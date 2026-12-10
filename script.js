// تنفيذ رسالة الترحيب عند الضغط على الزر
const welcomeButton = document.getElementById("welcomeButton");
const welcomeMessage = document.getElementById("welcomeMessage");

welcomeButton.addEventListener("click", function () {
    welcomeMessage.textContent = "أهلًا وسهلًا بك في صفحة بحث استضافة الويب وأسماء النطاقات!";
});
