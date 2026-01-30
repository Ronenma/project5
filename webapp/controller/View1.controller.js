sap.ui.define([
    "sap/ui/core/mvc/Controller",

    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
],
    function (Controller, JSONModel, Filter, FilterOperator) {
        "use strict";

        return Controller.extend("project5.controller.View1", {
            onInit: function () {
                this.oODataModel = this.getOwnerComponent().getModel();
                var sEntitySetPath = "/NetworkHeaderSet('4000029')/NetworkToActivity"; // Replace with your Entity Set name
                var oFilters = []; // Optional: Add filters
                // Example filter:
                // oFilters.push(new Filter("ProductId", FilterOperator.EQ, "123"));
                this.oODataModel.read(sEntitySetPath, {
                filters: oFilters,
                success: function(oData, oResponse) {
                    // Data is in oData.results (an array of entities)
                    console.log("Fetched data:", oData.results);
                    debugger;

                    // You can set this data to a JSON model to bind to a view control
                    var oJSONModel = new JSONModel(oData.results);
                    this.getView().setModel(oJSONModel, "productsModel");
                    }.bind(this), // Use .bind(this) to maintain the controller's context
                    error: function(oError) {
                        console.error("Error fetching data:", oError);
                    }
                })
            }}
        )}
    )

        