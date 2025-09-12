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

$(document).on("click", ".editProduct", function() {
    let productId = $(this).data("id");
    alert("✏️ Edit product: " + productId);
    // TODO: fetch product details by ID and open a modal form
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
                    { data: "isActive" },
					{
						data: null,
						orderable: false,
						searchable: false,
						render: function(data, type, row) {
							return `
					                                <button class="btn btn-sm editProduct p-1" data-id="${row.productId}">
					                                    <i class="bi bi-pencil-square text-primary"></i>
					                                </button>
					                                <button class="btn btn-sm deleteProduct p-1" data-id="${row.productId}">
					                                    <i class="bi bi-trash"></i>
					                                </button>
					                            `;
						}
					}
                ],
				columnDefs: [
				        { width: "100px", targets: -1 } // Fix Action column width (last column)
				    ],
                dom: 'Bfrtip',
				buttons: [
				    { extend: 'copy',  text: '<i class="fas fa-copy"></i>',   titleAttr: 'Copy' },
				    { extend: 'csv',   text: '<i class="fas fa-file-csv"></i>', titleAttr: 'CSV' },
				    { extend: 'excel', text: '<i class="fas fa-file-excel"></i>', titleAttr: 'Excel' },
				    { extend: 'pdf',   text: '<i class="fas fa-file-pdf"></i>', titleAttr: 'PDF' },
				    { extend: 'print', text: '<i class="fas fa-print"></i>', titleAttr: 'Print' }
				]

            })
			$("#viewProducts").hide();
        },
        error: function(err) {
            console.error("Error fetching products:", err);
        }
    });
});

$(document).on("click", ".deleteProduct", function() {
	let productId = $(this).data("id");
	let table = $("#productsTable").DataTable();
	let row = $(this).closest("tr");
	if (confirm("Are you sure you want to delete this product?")) {
		$.ajax({
			url: "delete",
			type: "POST",
			data: { id: productId },
			success: function() {
				alert("🗑️ Product deleted successfully!");
				table.row(row).remove().draw();
			},
			error: function(xhr) {
				alert("❌ Error deleting product: " + xhr.responseText);
			}
		});
	}
});