"use strict";
class WhatsappOldVersion {
    sendMessage() {
        console.log("User send test msgs,images,contact,put status,voice call");
    }
}
class WhatsappNewVersion extends WhatsappOldVersion {
    sendMessage() {
        super.sendMessage();
        console.log("Payment Transactions,meta AI,Status UI..");
    }
}
let v2 = new WhatsappNewVersion();
v2.sendMessage();
