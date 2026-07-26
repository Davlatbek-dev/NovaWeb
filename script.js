const searchInput = document.querySelector(".search input");

searchInput.addEventListener("keydown", function(e){

    if(e.key === "Enter"){

        let search = this.value.trim();

        if(search !== ""){

            window.open(
                "https://www.google.com/search?q=" + encodeURIComponent(search),
                "_blank"
            );

        }

    }

});
