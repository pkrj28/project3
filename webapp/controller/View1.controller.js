sap.ui.define([
    "sap/ui/core/mvc/Controller",
	"sap/m/MessageBox",
	"sap/m/MessageToast"
], (Controller,MessageBox) => {
    "use strict";

    return Controller.extend("com.project3.project3.controller.View1", {
        onInit() {
        },
    onPlus: function() {
    var num1 = Number(this.getView().byId("Number1").getValue());  
    var num2 = Number(this.byId("Number2").getValue());
    var num3 = num1 + num2;
    this.getView().byId("Result").setValue(num3);
    },
     onMinus: function() {
    var num1 = Number(this.getView().byId("Number1").getValue());  
    var num2 = Number(this.byId("Number2").getValue());
    var num3 = num1 - num2;
    this.getView().byId("Result").setValue(num3);
    },
     onDevide: function() {
    var num1 = Number(this.getView().byId("Number1").getValue());  
    var num2 = Number(this.byId("Number2").getValue());
    if(num2 ==0){
			MessageBox.error("Please enter the number grater then 0");	
        }

    var num3 = num1 / num2;
    this.getView().byId("Result").setValue(num3);
    },
     onMultiply: function() {
    var num1 = Number(this.getView().byId("Number1").getValue());  
    var num2 = Number(this.byId("Number2").getValue());
    var num3 = num1 * num2;
    this.getView().byId("Result").setValue(num3);
    }
    });
});