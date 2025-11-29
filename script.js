// Simple example using jQuery to toggle skills section
// Make sure jQuery is included in the HTML pages (see below)

$(document).ready(function() {
  $("#toggleSkillsBtn").click(function() {
    $("#skillsSection").slideToggle(); // show/hide with animation
  });
});
