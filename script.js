// Store all delivery issues in this array
var issues = [];

var form = document.getElementById("issueForm");
var table = document.getElementById("issueTable");

// Add a new issue when the form is submitted
form.addEventListener("submit", function(event) {
    event.preventDefault();

    var deliveryId = document.getElementById("deliveryId").value;
    var customerName = document.getElementById("customerName").value;
    var issueType = document.getElementById("issueType").value;
    var notes = document.getElementById("notes").value;

    var priority = document.querySelector('input[name="priority"]:checked').value;

    var newIssue = {
        id: Date.now(),
        deliveryId: deliveryId,
        customerName: customerName,
        issueType: issueType,
        priority: priority,
        notes: notes,
        status: "Open"
    };

    issues.push(newIssue);

    form.reset();
    document.getElementById("message").innerHTML = "Issue added successfully.";

    showIssues();
});

// Display issues in the table
function showIssues() {
    table.innerHTML = "";

    var typeValue = document.getElementById("filterType").value;
    var statusValue = document.getElementById("filterStatus").value;

    var openCount = 0;
    var resolvedCount = 0;
    var shownCount = 0;

    for (var i = 0; i < issues.length; i++) {
        if (issues[i].status == "Open") {
            openCount++;
        } else {
            resolvedCount++;
        }

        if ((typeValue == "All" || issues[i].issueType == typeValue) &&
            (statusValue == "All" || issues[i].status == statusValue)) {

            var row = document.createElement("tr");

            if (issues[i].status == "Resolved") {
                row.classList.add("resolved");
            }

            row.innerHTML =
                "<td>" + issues[i].deliveryId + "</td>" +
                "<td>" + issues[i].customerName + "</td>" +
                "<td>" + issues[i].issueType + "</td>" +
                "<td>" + issues[i].priority + "</td>" +
                "<td>" + issues[i].status + "</td>" +
                "<td>" +
                '<button class="action-button" data-action="resolve" data-id="' + issues[i].id + '"' +
                (issues[i].status == "Resolved" ? " disabled" : "") + '>Resolve</button>' +
                '<button class="action-button" data-action="delete" data-id="' + issues[i].id + '">Delete</button>' +
                "</td>";

            table.appendChild(row);
            shownCount++;
        }
    }

    document.getElementById("total").innerHTML = issues.length;
    document.getElementById("open").innerHTML = openCount;
    document.getElementById("resolved").innerHTML = resolvedCount;

    document.getElementById("noIssues").style.display =
        shownCount == 0 ? "block" : "none";
}

// Filter the table when dropdown values change
document.getElementById("filterType").addEventListener("change", showIssues);
document.getElementById("filterStatus").addEventListener("change", showIssues);

// Handle Resolve and Delete button clicks
table.addEventListener("click", function(event) {
    var action = event.target.getAttribute("data-action");
    var id = event.target.getAttribute("data-id");

    if (action == "resolve") {
        for (var i = 0; i < issues.length; i++) {
            if (issues[i].id == id) {
                issues[i].status = "Resolved";
            }
        }
        showIssues();
    }

    if (action == "delete") {
        var answer = confirm("Are you sure you want to delete this issue?");

        if (answer == true) {
            for (var i = 0; i < issues.length; i++) {
                if (issues[i].id == id) {
                    issues.splice(i, 1);
                    break;
                }
            }
            showIssues();
        }
    }
});

// Show an empty table when the page first opens
showIssues();
