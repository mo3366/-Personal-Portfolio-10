 //---------------------

  var themeBtn = document.getElementById("theme-toggle-button");
themeBtn.addEventListener("click" ,function(){
    if(document.querySelector('html').classList.contains('dark')){
        document.querySelector('html').classList.remove('dark');
}
else{
            document.querySelector('html').classList.add('dark');
}
})

  //---------------------

 var filterButtons = document.getElementsByClassName("portfolio-filter");
  var items = document.getElementsByClassName("portfolio-item");

  for (var i = 0; i < filterButtons.length; i++) {
    filterButtons[i].onclick = function () {

      var filter = this.getAttribute("data-filter");

      for (var j = 0; j < items.length; j++) {
        var category = items[j].getAttribute("data-category");

        if (filter === "all" || category === filter) {
          items[j].style.display = "block";
        } else {
          items[j].style.display = "none";
        }
      }
    };
  }

  //---------------------
document.addEventListener("DOMContentLoaded", function () {
    var sections = document.querySelectorAll("section");
    var navLinks = document.querySelectorAll("nav a");
    window.onscroll = function () {
        var currentSectionId = "";
        for (var i = 0; i < sections.length; i++) {
            var section = sections[i];
            if (window.pageYOffset >= section.offsetTop - 150) {
                currentSectionId = section.getAttribute("id");
            }
        }
        for (var j = 0; j < navLinks.length; j++) {
            var link = navLinks[j];
            link.classList.remove("active");
            if (link.getAttribute("href") === "#" + currentSectionId) {
                link.classList.add("active");
            }
        }
    };
});




