!function () {
    var a = "spc_lang",
        e = "en";

    var n = {
        en: {
            spc_1: "PT Samudera Pasifik Cemerlang Batam",
            spc_2: "PT Samudera Pasifik Cemerlang Kendari",
            hero1_label: "Marine & Mining Industrial Supplier",
            tagline: "Marine Supplier · Ship Chandler · Mining & Industrial Supplier",
            hero1_desc: "Serving the marine, offshore, mining, and industrial sectors with high-quality products and fast, reliable delivery services.",
            pick: "Select your nearest office",
            office_1: "Head Office",
            office_2: "Office",
            enter: "Enter Website",
            batam_desc: "Marine supplier, ship chandler & supplier alat perkapalan serving the shipyards, ports and offshore operations across the Riau Islands.",
            kendari_desc: "Marine supplier, ship chandler & supplier alat perkapalan serving marine, mining and industrial operations across Southeast Sulawesi.",
            t1: "High-Quality",
            t2: "2000+ Products",
            t3: "Fast Delivery",
            rights: "All Rights Reserved."
        },

        id: {
            spc_1: "PT Samudera Pasifik Cemerlang Batam",
            spc_2: "PT Samudera Pasifik Cemerlang Kendari",
            hero1_label: "Pemasok Industri Kelautan & Pertambangan",
            tagline: "Marine Supplier · Ship Chandler · Supplier Pertambangan & Industri",
            hero1_desc: "Melayani kebutuhan perkapalan, offshore, pertambangan, dan industri dengan produk berkualitas serta pengiriman yang cepat dan terpercaya.",
            pick: "Pilih kantor terdekat Anda",
            office_1: "Kantor Pusat",
            office_2: "Kantor",
            enter: "Masuk Website",
            batam_desc: "Marine supplier, ship chandler & supplier alat perkapalan yang melayani galangan kapal, pelabuhan, dan operasi lepas pantai di Kepulauan Riau.",
            kendari_desc: "Marine supplier, ship chandler & supplier alat perkapalan yang melayani operasi marine, pertambangan, dan industri di Sulawesi Tenggara.",
            t1: "Berkualitas",
            t2: "2000+ Produk",
            t3: "Pengiriman Cepat",
            rights: "Hak Cipta Dilindungi."
        }
    };

    function i() {
        var i = function () {
            try {
                return localStorage.getItem(a) || e
            } catch (a) {
                return e
            }
        }();

        n[i] || (i = "en");

        var t = n[i];

        document.documentElement.lang = i,
        document.querySelectorAll("[data-i18n]").forEach(function (a) {
            var e = t[a.getAttribute("data-i18n")];
            void 0 !== e && (a.textContent = e)
        }),
        document.querySelectorAll(".lang-btn").forEach(function (a) {
            a.classList.toggle("active", a.dataset.lang === i),
            a.setAttribute("aria-pressed", String(a.dataset.lang === i))
        })
    }

    document.querySelectorAll(".lang-btn").forEach(function (n) {
        n.addEventListener("click", function () {
            !function (n) {
                e = n;

                try {
                    localStorage.setItem(a, n)
                } catch (a) {
                }
            }(n.dataset.lang),
            i()
        })
    }),
    document.getElementById("year").textContent = (new Date).getFullYear(),
    i()
}();