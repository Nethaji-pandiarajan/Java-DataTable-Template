$(document).ready(function () {
    $("#productForm").on("submit", function (e) {
        e.preventDefault();

        // Collect form data into JSON object
        let productData = {
            productCode: $("#productCode").val(),
            productName: $("#productName").val(),
            description: $("#description").val(),
            categoryId: $("#categoryId").val(),
            unitOfMeasure: $("#unitOfMeasure").val(),
            costPrice: $("#costPrice").val(),
            sellingPrice: $("#sellingPrice").val(),
            brand: $("#brand").val(),
            isActive: $("#isActive").is(":checked")
        };

        // AJAX POST request to backend
        $.ajax({
            url: "http://localhost:8080/api/products",
            type: "POST",
            contentType: "application/json",
            data: JSON.stringify(productData),
            success: function (response) {
                $("#responseMessage").text("✅ Product added successfully!");
                $("#productForm")[0].reset();
            },
            error: function (xhr) {
                $("#responseMessage").css("color", "red")
                    .text("❌ Error: " + xhr.responseText);
            }
        });
    });
});
$(document).on("click", "#viewProducts", function() {
    $.ajax({
        type: "GET",
        url: "api", // Make sure the URL matches your controller
        success: function(data) {
            console.log(data);

            // Destroy existing DataTable if it exists
            if ($.fn.DataTable.isDataTable("#productsTable")) {
                $("#productsTable").DataTable().clear().destroy();
            }

            // Initialize DataTable
            $("#productsTable").DataTable({
                data: data, // your array from AJAX
                columns: [
                    { data: "productCode" },
                    { data: "productName" },
                    { data: "description" },
                    { data: "categoryId" },
                    { data: "unitOfMeasure" },
                    { data: "costPrice" },
                    { data: "sellingPrice" },
                    { data: "brand" },
                    { data: "isActive" }
                ],
                dom: 'Bfrtip',
                buttons: ['copy', 'csv', 'excel', 'pdf', 'print']
            });
        },
        error: function(err) {
            console.error("Error fetching products:", err);
        }
    });
});

