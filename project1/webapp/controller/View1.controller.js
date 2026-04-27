sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("project1.controller.View1", {
        onInit() {
     
    },



onRowClick: function (oEvent) {
    var oItem = oEvent.getParameter("listItem");
    var oContext = oItem.getBindingContext();
    var spath = oContext.getPath();
    const oRouter = this.getOwnerComponent().getRouter();

    
    oRouter.navTo("RouteDetails2", {
        spath: window.encodeURIComponent(spath)
    });
},

onEditPress: function(){
     var oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteDetails3")
}



    });
});