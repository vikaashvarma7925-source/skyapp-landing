/* WhatsApp button target - single place to change the number or the message. */
var WA_NUMBER='918874776694'; /* PLACEHOLDER - waiting for Vikas to confirm which number takes business enquiries */
var WA_MESSAGE='Hi, mujhe apne business ke liye website chahiye';
(function(){var u='https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(WA_MESSAGE);
document.querySelectorAll('[data-wa]').forEach(function(a){a.setAttribute('href',u);});})();
