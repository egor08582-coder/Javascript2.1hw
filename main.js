const canvas = document.getElementById("canvasId");
    const g = canvas.getContext("2d");

    g.beginPath(); 
    g.rect(100, 100, 200, 200);
    g.stroke();

    g.beginPath();  
    g.arc(200, 200, 30, 0, Math.PI * 2); 
    g.fillStyle = "blue"; 
    g.fill();

    g.beginPath(); g.moveTo(300, 300); 
    g.lineTo(350, 250); 
    g.lineTo(400, 300); 
    g.closePath(); 
    g.fillStyle = "green"; 
    g.fill();