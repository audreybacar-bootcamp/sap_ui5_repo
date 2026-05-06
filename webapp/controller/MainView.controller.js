sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("sapui5github.controller.MainView", {
        onInit() {
        },

onClear: function () {
    this.byId("name").setValue("");
    this.byId("Street").setValue("");
    this.byId("No").setValue("");
    this.byId("inputzipcode").setValue("");
    this.byId("city").setValue("");
}
    });
});
