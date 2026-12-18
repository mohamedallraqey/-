/* Firebase Cloud Messaging service worker */
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");
firebase.initializeApp({
 apiKey:"AIzaSyD2GCI0NsFK15vQJd9UHlDJe3ftpJxnx9I",
 authDomain:"chat-private-c0d72.firebaseapp.com",
 projectId:"chat-private-c0d72",
 storageBucket:"chat-private-c0d72.firebasestorage.app",
 messagingSenderId:"1049028014837",
 appId:"1:1049028014837:web:9fa7a78b2acc9a9fdd8bbc"
});
const messaging=firebase.messaging();
messaging.onBackgroundMessage(payload=>{
 const title=payload.notification?.title||"رسالة جديدة ❤️";
 const options={body:payload.notification?.body||"عندك رسالة جديدة في LoveSpace",icon:"./icon.svg",data:payload.data||{}};
 self.registration.showNotification(title,options);
});
self.addEventListener("notificationclick",event=>{event.notification.close();event.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(list=>{for(const c of list){if("focus"in c)return c.focus()}return clients.openWindow("./")}))});
