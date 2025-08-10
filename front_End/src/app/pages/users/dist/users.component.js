"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.UsersComponent = void 0;
var core_1 = require("@angular/core");
var rxjs_1 = require("rxjs");
var config_1 = require("../../config");
var operators_1 = require("rxjs/operators");
var UsersComponent = /** @class */ (function () {
    function UsersComponent(http, modalService) {
        var _this = this;
        this.http = http;
        this.modalService = modalService;
        this.users = []; // Holds the data for the table
        this.dtOptions = {};
        this.dtTrigger = new rxjs_1.Subject();
        this.typeaheadData = function (text$) {
            return text$.pipe(operators_1.debounceTime(200), operators_1.distinctUntilChanged(), operators_1.map(function (term) { return term.length < 1 ? []
                : _this.users.filter(function (v) { return v.toLowerCase().indexOf(term.toLowerCase()) > -1; }).slice(0, 10); }));
        };
    }
    UsersComponent.prototype.toggleRightSidebar = function () {
        document.querySelector('#form-add').classList.toggle('open');
    };
    UsersComponent.prototype.openMediumModal = function (mediumModalContent) {
        this.modalService.open(mediumModalContent);
    };
    UsersComponent.prototype.ngOnInit = function () {
        var _this = this;
        //for tables
        this.dtOptions = {
            pagingType: 'full_numbers',
            ordering: true,
            serverSide: true,
            lengthMenu: [5, 10, 15, 25, 50, 100],
            pageLength: 5,
            processing: true,
            ajax: function (dataTablesParameters, callback) {
                var searchQueries = dataTablesParameters.columns.map(function (column) { return column.search.value; }); // Extract the search query values from each column
                // Exclude the "order" parameter from the request
                // delete dataTablesParameters.order;
                dataTablesParameters.pageSize = dataTablesParameters.length;
                dataTablesParameters.pageNumber = (dataTablesParameters.start / dataTablesParameters.length) + 1;
                dataTablesParameters.searchTerm = dataTablesParameters.search.value;
                _this.http
                    .post('http://localhost:3000/api/users/paginate', dataTablesParameters)
                    .subscribe(function (response) {
                    var usersArray = Object.values(response.data);
                    _this.users = usersArray;
                    callback({
                        recordsTotal: response.recordsTotal,
                        recordsFiltered: response.recordsTotal,
                        data: response.data // Limited data for the current page
                    });
                });
            },
            columns: [
                // Define your column configuration here
                { data: 'userName', orderable: true, className: 'custom-class' },
                { data: 'userEmail', orderable: true, width: '10%' },
                { data: 'userPhone', orderable: true },
                { data: 'userCountry', orderable: false },
                {
                    data: 'userProfile', orderable: false,
                    render: function (data, type, row) {
                        return "<img src=\"" + config_1.getServerBaseUrl() + "/img/users/" + data + "\" alt=\"Image\">";
                    }
                },
                {
                    // Column for edit button
                    data: null,
                    orderable: false,
                    render: function (data, type, row) {
                        return '<button class="btn btn-dark edit-btn" data-id="' + row.id + '"><i class="mdi mdi-eye-outline text-primary"></i>Edit</button>';
                    }
                },
                {
                    // Column for delete button
                    data: null,
                    orderable: false,
                    render: function (data, type, row) {
                        return '<button class="btn btn-dark delete-btn" data-id="' + row.id + '"><i class="mdi mdi-close text-danger"></i>Remove</button>';
                    }
                },
            ]
        };
    };
    UsersComponent.prototype.ngAfterViewInit = function () {
        this.dtTrigger.next();
    };
    UsersComponent.prototype.ngOnDestroy = function () {
        this.dtTrigger.unsubscribe();
    };
    UsersComponent = __decorate([
        core_1.Component({
            selector: 'ngx-users',
            templateUrl: './users.component.html',
            styleUrls: ['./users.component.scss']
        })
    ], UsersComponent);
    return UsersComponent;
}());
exports.UsersComponent = UsersComponent;
