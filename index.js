const {onDocumentCreated} = require("firebase-functions/v2/firestore");
const {initializeApp} = require("firebase-admin/app");
const {getFirestore} = require("firebase-admin/firestore");
const {getMessaging} = require("firebase-admin/messaging");
initializeApp();
exports.notifyOnNewMessage = onDocumentCreated("chats/{chatId}/messages/{messageId}", async event => {
  const msg = event.data?.data();
  if (!msg) return;
  const db = getFirestore();
  const chatSnap = await db.doc(`chats/${event.params.chatId}`).get();
  if (!chatSnap.exists) return;
  const members = chatSnap.data().members || [];
  const recipient = members.find(uid => uid !== msg.sender);
  if (!recipient) return;
  const userSnap = await db.doc(`users/${recipient}`).get();
  const senderSnap = await db.doc(`users/${msg.sender}`).get();
  const senderName = senderSnap.exists ? senderSnap.data().name : "رسالة جديدة";
  const tokenSnap = await db.collection(`users/${recipient}/tokens`).get();
  const tokens = tokenSnap.docs.map(d => d.data().token).filter(Boolean);
  if (!tokens.length) return;
  const body = msg.type === "image" ? "أرسل لك صورة 📷" : msg.type === "audio" ? "أرسل لك رسالة صوتية 🎙️" : (msg.text || "رسالة جديدة").slice(0, 120);
  const result = await getMessaging().sendEachForMulticast({
    tokens,
    notification: {title: `${senderName} ❤️`, body},
    data: {chatId: event.params.chatId},
    webpush: {fcmOptions: {link: "/"}}
  });
  const invalid = [];
  result.responses.forEach((r, i) => {
    if (!r.success && ["messaging/registration-token-not-registered","messaging/invalid-registration-token"].includes(r.error?.code)) invalid.push(tokens[i]);
  });
  if (invalid.length) {
    const batch = db.batch();
    tokenSnap.docs.forEach(d => { if (invalid.includes(d.data().token)) batch.delete(d.ref); });
    await batch.commit();
  }
});