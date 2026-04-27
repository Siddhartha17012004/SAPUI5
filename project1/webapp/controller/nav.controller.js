sap.ui.define([
  "sap/ui/core/mvc/Controller"
], (BaseController) => {
  "use strict";

  return BaseController.extend("project1.controller.nav", {
      onInit() {

        const oRouter = this.getOwnerComponent().getRouter();

        oRouter.getRoute("RouteDetails2")
                .attachPatternMatched(this._onObjectMatched, this);
      },

    _onObjectMatched : function(oEvent){
        var sArguments = oEvent.getParameter("arguments");
    
        var spath= window.decodeURIComponent(sArguments.spath);

        this.getView().bindElement({
	 			        path: spath
	 	 	});

},

onEditPress: function(oEvent){
    var oContext = this.getView().getBindingContext();
    var sPath = oContext.getPath();

    this.getOwnerComponent().getRouter().navTo("RouteDetails3", {
        spath: encodeURIComponent(sPath)
    });
}

  });
});