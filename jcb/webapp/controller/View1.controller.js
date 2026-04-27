sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("jcb.controller.View1", {
        onInit() {
        },


        onLogin: function () {
            var Username = this.byId("username").getValue();
            var UserPass = this.byId("password").getValue();

            var aUsers = [
                { username: "Siddhartha11@gmail.com", password: "987654321"},
                { username: "Debasish@gmail.com", password: "987654321" },
                { username: "Suvendu@gmail.com", password: "987654321" },
                { username: "Subhashree@gmail.com", password: "987654321" },
                { username: "Kritika@gmail.com", password: "987654321" },
                { username: "Rudra@gmail.com", password: "987654321" },
                { username: "Nitin@gmail.com", password: "987654321" },
                { username: "Saee@gmail.com", password: "987654321" },
                { username: "Ashish@gmail.com", password: "987654321" }
            ];

            var isValid = aUsers.some(function (user) {
                return user.username === Username && user.password === UserPass;
            });

            if (isValid) {
                var oRouter = this.getOwnerComponent().getRouter();
                oRouter.navTo("RouteLogin");
            } else {
                MessageToast.show("Invalid Username or Password");
            }
            // if (Username === "Siddhartha" && UserPass === "98765432") {
            //     var oRouter = this.getOwnerComponent().getRouter();
            //     oRouter.navTo("RouteLogin")
            // } else {
            //     MessageToast.show("Invalid Username or Password");
            // }
        }
    
    });
});