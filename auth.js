function getCurrentUser(){return JSON.parse(localStorage.getItem("glowbeauty-session"));}
function requireLogin(){const page=location.pathname.split("/").pop();if(!["login.html","register.html"].includes(page)&&!getCurrentUser())location.replace("login.html");}
function logout(){localStorage.removeItem("glowbeauty-session");location.replace("login.html");}
document.addEventListener("DOMContentLoaded",()=>{requireLogin();document.querySelectorAll(".logout-button").forEach(b=>b.addEventListener("click",logout));});
