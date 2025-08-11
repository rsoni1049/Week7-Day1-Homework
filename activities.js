        $(document).ready(function() {
            // User interaction with table cells
            $("td").click(function() {
                var content = $(this).text(); // Get content of cell

                if (content != "Not Available") { // Check if content is available
                    $(this).toggleClass("tdhighlight"); // Toggle highlight class

                    if ($(this).hasClass("tdhighlight")) { // If cell is selected
                        $('#displaySelected').css({
                            "visibility": "visible",
                            "margin-top": "2em"
                        });
                        $('#result').append("<p>"+content+"</p>"); // Add activity to list
                    } else { // If cell is deselected
                        $('#result p:contains('+content+')').remove(); // Remove activity from list

                        // Check if no activities are selected
                        if ($('#result p').length === 0) {
                            $('#displaySelected').css({
                                "visibility": "hidden",
                                "margin-top": "0"
                            });
                        }
                    }
                }
            });

            // Handle Get Info button click
            $('#sendinfo button').click(function() {
                var email = $('#sendinfo input').val();
                if (email && email.includes('@')) {
                    alert("Thank you! We'll send information about your selected activities to " + email);
                } else {
                    alert("Please enter a valid email address");
                }
            });
        });