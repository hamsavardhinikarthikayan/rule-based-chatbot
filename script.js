// Wait until the HTML page is fully loaded
document.addEventListener("DOMContentLoaded",()=>{

    // Get elements from HTML
    const chatMessages=document.getElementById("chat-messages");
    const userInput=document.getElementById("user-input");
    const sendButton=document.getElementById("send-button");

    //Simple responses for the chatbot
    // stored as key value pair . hello,hi bye are key and their corresponding values are there
   // Predefined bot responses (key-value pairs)
    const botResponses={
        hello:"Hello! How can I help you today?",
        hi:"Hi there! How can I assist you?",
        "how are you":"I'm doing well,thank you! How about you?",
        "what can you do":"I can answer simple questions and have basc conversations.",
        bye:"Goodbye! Have a great day!",
        default:"I'm not sure I understand.Could you try asking something else"

    };


    //Function to add a message to the chat
    // takes two parameters..isUser checks whether it is user or bot..if user true or nth is taken as deafult bot

    function addMessage(message,isUser=false){
        const messageDiv=document.createElement("div");
        messageDiv.classList.add("message");
          // Decide whether it's user or bot message
        messageDiv.classList.add(isUser ? "user-message":"bot-message");

        const messageText=document.createElement("p"); // p tag
         
        messageText.textContent=message;   // user msg in p tag as in html bot msg
            // Add text to message div
        messageDiv.appendChild(messageText);  // linking msgtxt in msgdiv
            // Add message to chat area
        chatMessages.appendChild(messageDiv); // linking msddiv to chatmsgs
         // Auto scroll to bottom
        chatMessages.scrollTop=chatMessages.scrollHeight; //scrolls to the bottom of the screen

    }

    //function to get bot response
    function getBotResponse(userMessage){
        const lowerMessage=userMessage.toLowerCase();

        //checking user message in botresponse key value pair and return the corresponding value
           // Loop through predefined responses
        for(const[key,value] of Object.entries(botResponses)){
            if(lowerMessage.includes(key)){
                return value;
            }
        }
        // if no key matched return default response
        return botResponses.default;
    }

    //function to handle sending messages

    function sendMessage(){
        const message=userInput.value.trim();
        if(message){
            // Show user message
            addMessage(message,true);
            //make userInput empty after displaying msg
            userInput.value="";

            //stimulate bot thinking
            setTimeout(()=>{
                const botResponse=getBotResponse(message);
                addMessage(botResponse);
            },500);
        } 
    }

    //Event listeners
    //if send button is clicked by user then 
    sendButton.addEventListener("click",sendMessage);

    // if user uses enter to send messgae to bot
    userInput.addEventListener("keypress",(e)=>{
        if(e.key==="Enter"){
            sendMessage();
        }
    });

});