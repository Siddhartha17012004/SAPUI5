sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast"
], (BaseController, MessageToast) => {
  "use strict";

  return BaseController.extend("project1.controller.Edit", {
     onInit: function () {
    this.getOwnerComponent().getRouter()
        .getRoute("RouteDetails3")
        .attachPatternMatched(this._onObjectMatched, this);
},

_onObjectMatched: function (oEvent) {

    var sPath = decodeURIComponent(oEvent.getParameter("arguments").spath);

    this.getView().bindElement({
        path: sPath
    });
},

 onSave: function () {

            var oView = this.getView();
            var oModel = oView.getModel();

            // Get current edited data
            var oData = oView.getBindingContext().getObject();

            console.log("Saved Data:", oData);

            // Refresh model (important)
            oModel.refresh(true);

            // Success message
            MessageToast.show("Data Saved Successfully ✅");

            // Navigate back to main page
            this.getOwnerComponent().getRouter().navTo("RouteView1");
        }

  });
});