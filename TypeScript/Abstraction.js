"use strict";
// Abstract class implementing interface
class UPIPaymentProcess {
    UPI(totalPrice) {
        console.log(totalPrice, "Payment process using UPI");
        if (totalPrice > 0) {
            console.log("UPI Payment Successful");
            return true;
        }
        console.log("Invalid Payment Amount");
        return false;
    }
}
// Inheriting UPI payment class
class NetBankingPaymentProcess extends UPIPaymentProcess {
    netBanking(totalPrice) {
        console.log(totalPrice, "Payment process using NetBanking");
        if (totalPrice > 0) {
            console.log("NetBanking Payment Successful");
            return true;
        }
        console.log("Invalid Payment Amount");
        return false;
    }
}
// Inheriting NetBanking payment class
class CardPaymentProcess extends NetBankingPaymentProcess {
    cardPayment(totalPrice) {
        console.log(totalPrice, "Payment process using Card");
        if (totalPrice > 0) {
            console.log("Card Payment Successful");
            return true;
        }
        console.log("Invalid Payment Amount");
        return false;
    }
}
// Creating object
class PaymentProcess extends CardPaymentProcess {
}
let p1 = new PaymentProcess();
console.log("\n----- UPI Payment -----");
p1.UPI(8000);
console.log("\n----- NetBanking Payment -----");
p1.netBanking(9000);
console.log("\n----- Card Payment -----");
p1.cardPayment(6000);
