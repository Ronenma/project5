sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (
    Controller
) {
    "use strict";

    return Controller.extend("project5.controller.View2", {

        /**
        
         */
        onInit: function () {

            this._onReadAll();

        },
        _onReadAll: function () {


            var oModel = this.getOwnerComponent().getModel();
            oModel.read("/NetworkHeaderSet", {
                success: function (oData) {
                    console.log(oData);
                    var jModel = new sap.ui.model.json.JSONModel(oData);
                    this.getView().byId("idTable").setModel(jModel, "Net");
                    var aData = jModel.getProperty("/results");
                    if (aData && Array.isArray(aData)) {
                        aData.forEach(function (oItem, iIndex) {
                            // Add a new property 'status' to each object
                            oItem.editable = false;
                            // You can also use standard JS bracket notation to add a property
                            // oItem['newProp'] = 'someValue';
                        });
                    }
                    console.log(aData);
                    jModel.setProperty("/results", aData);
                    this.getView().byId("idTable").setModel(jModel, "Net");


                    debugger;
                }.bind(this),
                error: function (oError) {
                    console.log(oError);
                }.bind(this)
            })

        },
        onEditButtonPress: function (oEvent) {
            if (oEvent.getSource().getText() === "Edit") {

                oEvent.getSource().setText("Submit");
                var oButton = oEvent.getSource();
                debugger;
                var oBindingContext = oButton.getBindingContext("Net");
                var oRowData = oBindingContext.getObject();
                //var sPath = oBindingContext.getPath();
                oRowData.editable = true;
                oBindingContext.getModel().refresh(true);
                debugger;

            }
            else {

                debugger;
                oEvent.getSource().setText("Edit");
                var oModel = this.getOwnerComponent().getModel();
                oModel.setUseBatch(true); // Ensure batch is on if required by your backend
                //oModel.setDefaultUpdateMethod(sap.ui.model.odata.UpdateMethod.Put); //
                var oButton = oEvent.getSource();
                var oBindingContext = oButton.getBindingContext("Net");
                var oRowData = oBindingContext.getObject();

                var oUpdatePayload = Object.assign({}, oRowData);
                delete oUpdatePayload.editable;
                delete oUpdatePayload.__metadata;
                delete oUpdatePayload.anyOtherUiProperty;






                oModel.update("/NetworkHeaderSet('4000029')", oUpdatePayload,
                    {
                        success: function (oData) {
                            console.log(oData);

                        }.bind(this),
                        error: function (oError) {
                            console.log(oError);
                        }.bind(this)
                    })






                //   var oData = oEvent.getSource().getParent().getParent().getCells()[1];
                // console.log(oData);
                var oButton = oEvent.getSource();
                var oBindingContext = oButton.getBindingContext("Net");
                var oRowData = oBindingContext.getObject();
                //var sPath = oBindingContext.getPath();

                oRowData.editable = false;
                oBindingContext.getModel().refresh(true);


            }

        },
        onCreateButtonPress: function (oEvent) {
            //take row object
            // display fragment
            //press create / cancle
            // Create the dialog lazily
            debugger;

            if (!this._oDialog) {

                var oButton = oEvent.getSource();
                var oBindingContext = oButton.getBindingContext("Net");
                var oFormModel = new sap.ui.model.json.JSONModel(oBindingContext.getObject());

                this._oDialog = this.loadFragment({
                    name: "project5.view.createnetwork", // Use the correct path
                    controller : this
                }).then(function (oDialog) {
                    // Optional: add the dialog to the view as a dependent
                    //set model
                    this._oDialog = oDialog;
                    this.getView().setModel(oFormModel, "Form")
                    this.getView().addDependent(this._oDialog);
                    this._oDialog.open();
                }.bind(this));

            } else {
                this._oDialog.open();
            }

            // Open the dialog
            // this.pDialog.then(function (oDialog) {
            //     oDialog.open();
            // });


        },
        onCancel: function () {
            debugger;
            // Close the dialog
            this._oDialog.close();
            this._oDialog.destroy();
            this._oDialog = null;

        },
        onSave: function () {
            debugger;
            // Close the dialog
            var oData = this.getView().getModel("Form").getData();
               var oCreatePayload = Object.assign({}, oData);
                delete oCreatePayload.editable;
                delete oCreatePayload.__metadata;
                delete oCreatePayload.anyOtherUiProperty;
            var oModel = this.getOwnerComponent().getModel();
            oModel.create("/NetworkHeaderSet", oCreatePayload,
                {
                    success: function (oData) {
                        console.log(oData);
                         this.getView().getModel("Form").refresh(true);

                    }.bind(this),
                    error: function (oError) {
                        console.log(oError);
                    }.bind(this)
                })

            this._oDialog.close();
            this._oDialog.destroy();
            this._oDialog = null;

        },
          onCreateButtonPress1: function (oEvent) {
            //take row object
            // display fragment
            //press create / cancle
            // Create the dialog lazily
            debugger;

            if (!this._oDialog) {
             // var  oData = {"Aufnr": "333", "Ktext": "description"};

                var oButton = oEvent.getSource();
                var oBindingContext = oButton.getBindingContext("Net");
                var oFormModel = new sap.ui.model.json.JSONModel(oBindingContext.getObject());
               // var oFormModel = new sap.ui.model.json.JSONModel(oData);
                  

                this._oDialog = this.loadFragment({
                    name: "project5.view.test", // Use the correct path
                    controller : this
                }).then(function (oDialog) {
                    // Optional: add the dialog to the view as a dependent
                    //set model
                    this._oDialog = oDialog;
                    
                    this.getView().addDependent(this._oDialog);
                    this._oDialog.setModel(oFormModel, "Form")
                    this._oDialog.open();
                }.bind(this));

            } else {
                this._oDialog.open();
            }

            // Open the dialog
            // this.pDialog.then(function (oDialog) {
            //     oDialog.open();
            // });


        },
        onCancel1: function () {
            debugger;
            // Close the dialog
            this._oDialog.close();
            this._oDialog.destroy();
            this._oDialog = null;

        },
        onSave1: function () {
            debugger;
            // Close the dialog
            var oModel1 = this._oDialog.getModel("Form");
            //oModel1.refresh(true);
            var oData = oModel1.getData();
               var oCreatePayload = Object.assign({}, oData);
                delete oCreatePayload.editable;
                delete oCreatePayload.__metadata;
                delete oCreatePayload.anyOtherUiProperty;
            var oModel = this.getOwnerComponent().getModel();
            oModel.create("/NetworkHeaderSet", oCreatePayload,
                {
                    success: function (oData) {
                        console.log(oData);
                         this.getView().getModel("Form").refresh(true);

                    }.bind(this),
                    error: function (oError) {
                        console.log(oError);
                    }.bind(this)
                })

            this._oDialog.close();
            this._oDialog.destroy();
            this._oDialog = null;

        }
        

    });
});