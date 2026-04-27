sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, JSONModel, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("jcb.controller.mechanism", {


        onInit() {



            var oData = {

                Employees: [

                    { ID: "1", Name: "Chinmya", City: "Banglore", Department: "A" },
                    { ID: "2", Name: "Swapnajit", City: "Oman", Department: "B" },
                    { ID: "3", Name: "Saee", City: "Pakistan", Department: "A" },
                    { ID: "4", Name: "Subhashree", City: "Pakistan", Department: "B" },
                    { ID: "5", Name: "Suvendu", City: "Goa", Department: "B" },
                    { ID: "6", Name: "Debasis", City: "Mumbai", Department: "B" },
                    { ID: "7", Name: "Siddharth", City: "Bhubneswar", Department: "B" },
                    { ID: "8", Name: "Ashish", City: "Bhubaneswar", Department: "B" },
                    { ID: "9", Name: "Rudra", City: "Mumbai", Department: "A" },
                    { ID: "10", Name: "Nitin", City: "Goa", Department: "A" },
                    { ID: "11", Name: "Kritika", City: "Banglore", Department: "B" },
                    { ID: "12", Name: "Aman", City: "Banglore", Department: "A" },
                    { ID: "13", Name: "Sudhir", City: "Banglore", Department: "A" },
                    { ID: "14", Name: "Harish", City: "Ireland", Department: "B" }

                ]
            };

            var oModel = new sap.ui.model.json.JSONModel(oData);
            this.getView().setModel(oModel);

        },






        onSearch: function () {

            var oView = this.getView();
            var aFilters = [];

            var sCity = oView.byId("citySearch").getValue();
            var sDept = oView.byId("deptSearch").getValue();

            if (sCity) {
                aFilters.push(new Filter("City", FilterOperator.Contains, sCity));
            }

            if (sDept) {
                aFilters.push(new Filter("Department", FilterOperator.Contains, sDept));
            }

            var oTable = oView.byId("customerTable");
            var oBinding = oTable.getBinding("items");

       
            oBinding.filter(aFilters);

          

            var aAllData = this.getView().getModel().getProperty("/Employees");

         
            var aFilteredData = aAllData.filter(function (item) {

                var bCity = true;
                var bDept = true;

                if (sCity) {
                    bCity = item.City.toLowerCase().includes(sCity.toLowerCase());
                }

                if (sDept) {
                    bDept = item.Department.toLowerCase().includes(sDept.toLowerCase());
                }

                return bCity && bDept;
            });

            this._updateChart(aFilteredData);
        },

        _updateChart: function (aData) {

            var oCount = {};

            aData.forEach(function (item) {

                if (!oCount[item.Department]) {
                    oCount[item.Department] = 0;
                }

                oCount[item.Department]++;
            });

            var aChartData = [];

            for (var key in oCount) {
                aChartData.push({
                    Department: key,
                    Count: oCount[key]
                });
            }

            this.getView().getModel().setProperty("/ChartData", aChartData);
        }

    });
});