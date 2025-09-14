     const tooltip = document.getElementById("tooltip");
      const tooltipText = document.getElementById("tooltipText");

      tooltip.addEventListener("mouseenter", () => {
        tooltipText.style.visibility = "visible";
        tooltipText.style.opacity = "1";
      });

      tooltip.addEventListener("mouseleave", () => {
        tooltipText.style.visibility = "hidden";
        tooltipText.style.opacity = "0";
      });

      tooltip.addEventListener("mousemove", (event) => {
        // กำหนดตำแหน่งของ tooltip ให้เป็นตำแหน่งของเมาส์ + offset เล็กน้อย
        tooltipText.style.left = event.clientX + 15 + "px";
        tooltipText.style.top = event.clientY - 0 + "px";
      });