sap.ui.define([
  "sap/ui/core/mvc/Controller"
], (BaseController) => {
  "use strict";

  return BaseController.extend("jcb.controller.Dashboard", {
      onInit() {
      },

      onNextPress: function(){
         var oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteDetails3")
      }
  });
});