class WhatsappOldVersion1 {
    sendMessage(): void {
        console.log("User can send text messages, images, contacts, update status and make voice calls.");
    }
}

class WhatsappNewVersion1 extends WhatsappOldVersion1 {
    sendMessage(): void {
        super.sendMessage();
        console.log("New features: Payment Transactions, Meta AI and Updated Status UI.");
    }
}
let v3 = new WhatsappNewVersion1();
v3.sendMessage();
