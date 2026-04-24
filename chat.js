let sendbtn = document.querySelector('#sendBtn');
let messageinput = document.querySelector('#text');
let user = document.querySelector('#user');
let section = document.querySelector('#section');

sendbtn.addEventListener("click", sendmessage);

messageinput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        e.preventDefault();
        sendmessage();
    }
});

window.addEventListener("load", loadchat);

function sendmessage() {
    let text = messageinput.value.trim();
    let use = user.value.trim();

    if (text === "" || use === "") return;

    let messageobj = {
        user: use,
        text: text
    };

    savechat(messageobj);
    loadchat(); // refresh UI

    messageinput.value = "";
}

function addmessageui(msg, index) {
    let messagediv = document.createElement('div');
    messagediv.classList.add("message",msg.user);
    messagediv.innerHTML = `
${msg.text}
  <button onclick="deletechat(${index})"
            style="background:red;color:white;border:none;
            padding:3px 6px;border-radius:4px;cursor:pointer;
            font-size:10px;">
            ✖
        </button>`

    section.appendChild(messagediv);
}

function savechat(message) {
    let chat = JSON.parse(localStorage.getItem("chatmessage")) || [];
    chat.push(message);
    localStorage.setItem("chatmessage", JSON.stringify(chat));
}

function deletechat(index) {
    let chat = JSON.parse(localStorage.getItem("chatmessage")) || [];
    chat.splice(index, 1); // delete one message
    localStorage.setItem("chatmessage", JSON.stringify(chat));
    loadchat(); 
}

function loadchat() {
    section.innerHTML = "";
    let chat = JSON.parse(localStorage.getItem("chatmessage")) || [];
    chat.forEach((msg, index) => {
        addmessageui(msg, index);
    });

    section.scrollTop = section.scrollHeight;
}
