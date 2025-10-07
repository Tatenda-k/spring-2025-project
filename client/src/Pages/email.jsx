<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8" />
    <title>Email Template</title>
    <!-- Optionally include Font Awesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        crossorigin="anonymous" referrerpolicy="no-referrer" />
</head>

<body style="margin:0; padding:0; font-family: 'Inter', sans-serif; background-color:#F9FAFB;">
    <!-- Email Template Container -->
    <div id="email-container" style="min-height:100vh; background-color:#F9FAFB; padding:3rem 1rem;">
        <!-- Email Wrapper -->
        <div id="email-wrapper"
            style="max-width:42rem; width:100%; margin:0 auto; background-color:#fff; border-radius:0.75rem; box-shadow:0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05); overflow:hidden;">
            <!-- Email Header -->
            <div id="email-header" style="background-color:#4F46E5; padding:2rem 1.5rem; text-align:center;">
                <i class="fa-solid fa-ticket"
                    style="color:#ffffff; font-size:3rem; margin-bottom:1rem; display:block;"></i>
                <h1 style="font-size:1.875rem; color:#ffffff; margin:0;">Your Ticket(s) is Ready!</h1>
            </div>

            <!-- Email Content -->
            <div id="email-content" style="padding:2.5rem 2rem;">
                <!-- Greeting -->
                <div id="greeting" style="margin-bottom:1.5rem;">
                    <h2 style="font-size:1.5rem; color:#1F2937; margin:0;">Hello ,</h2>
                    <p style="color:#4B5563; margin-top:0.5rem;">Your ticket for the upcoming event has been
                        successfully generated.</p>
                </div>

                <!-- Ticket Details -->
                <div id="ticket-details"
                    style="background-color:#F9FAFB; border-radius:0.5rem; padding:1.5rem; margin-bottom:2rem;">
                    <div class="detail-row"
                        style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:1rem;">
                        <div>
                            <h3 style="font-size:1.125rem; font-weight:600; color:#1F2937; margin:0;">Event </h3>
                            <p style="color:#4B5563; margin:0;"><%= userName %>;</p>
                        </div>
                        <div class="text-right" style="text-align:right;">
                            <!-- <h3 style="font-size:1.125rem; font-weight:600; color:#1F2937; margin:0;">Date &amp; Time
                            </h3> -->
                            <p style="color:#4B5563; margin:0;">
                                <%= date %>
                            </p>
                            <p style="color:#4B5563; margin:0;">
                                <%= time %>
                            </p>
                        </div>
                    </div>
                </div>

                
                <div id="qr-section" style="text-align:center; margin-bottom:2rem;">
                    <p style="color:#4B5563; margin-bottom:1rem;">Scan this QR code attached the venue for entry</p>
                </div>

                <!-- Additional Info -->
                <div id="additional-info" style="border-top:1px solid #E5E7EB; padding-top:1.5rem;">
                    <div class="info-row"
                        style="display:flex; align-items:center; gap:0.5rem; color:#4B5563; margin-bottom:0.75rem;">
                        <i class="fa-solid fa-location-dot" style="color:#4F46E5;"></i>
                        <p style="margin:0;">
                            <%= vicinity %>
                        </p>
                    </div>
                    <div class="info-row"
                        style="display:flex; align-items:center; gap:0.5rem; color:#4B5563; margin-bottom:0.75rem;">
                        <i class="fa-solid fa-clock" style="color:#4F46E5;"></i>
                        <p style="margin:0;">
                            <%= time %>
                        </p>
                    </div>
                </div>
            </div>

            <div id="email-footer"
                style="background-color:#F9FAFB; padding:1.5rem 2rem; text-align:center; border-top:1px solid #E5E7EB;">
                <p style="font-size:0.875rem; color:#6B7280; margin:0;">This ticket is non-transferable and should be
                    presented at the entrance.</p>
                <div class="footer-links" style="margin-top:1rem; display:flex; justify-content:center; gap:1rem;">
                    <a href="#" style="color:#4F46E5; text-decoration:none; transition: color 0.2s ease;">
                        <i class="fa-solid fa-download" style="margin-right:0.25rem;"></i>
                        <span>Download PDF</span>
                    </a>
                    <a href="#" style="color:#4F46E5; text-decoration:none; transition: color 0.2s ease;">
                        <i class="fa-solid fa-calendar-plus" style="margin-right:0.25rem;"></i>
                        <span>Add to Calendar</span>
                    </a>
                </div>
            </div>
        </div>
    </div>
</body>

</html>