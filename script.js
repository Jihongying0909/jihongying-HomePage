console.log("吉虹颖的个人主页已加载成功。");

window.addEventListener("load", function () {
    console.log("Java HTTP Server 静态网页访问成功。");

    const sections = document.querySelectorAll(
        ".intro-strip, .section-grid, .experience-section, .cat-section, .project-section, .skills-section, .honor-section, .life-section"
    );

    sections.forEach(function (section) {
        section.style.opacity = "0";
        section.style.transform = "translateY(18px)";
        section.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    });

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.12 });

    sections.forEach(function (section) {
        observer.observe(section);
    });
});
