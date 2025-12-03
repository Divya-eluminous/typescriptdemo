var role;
(function (role) {
    role[role["admin"] = 0] = "admin";
    role[role["manager"] = 1] = "manager";
    role[role["user"] = 2] = "user";
})(role || (role = {}));
console.log(role.admin);
console.log(role.manager);
console.log(role.user);
var Status;
(function (Status) {
    Status[Status["Success"] = 200] = "Success";
    Status[Status["NotFound"] = 404] = "NotFound";
    Status[Status["ServerError"] = 500] = "ServerError";
})(Status || (Status = {}));
console.log(Status.Success);
console.log(Status.NotFound);
console.log(Status.ServerError);
