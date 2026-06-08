function setup() {
  createCanvas(600, 400);
  noLoop();
}

function draw() {
  background(220, 240, 255); // 하늘색 배경

  // 옷 
  fill(100, 150, 200); noStroke();
  rect(180, 320, 240, 100, 15);
  fill(255);
  triangle(260, 320, 300, 360, 220, 380); // 왼쪽 
  triangle(340, 320, 300, 360, 380, 380); // 오른쪽 

  // 목
  fill(255, 220, 180);
  rect(270, 275, 60, 50);

  // 얼굴 
  stroke(180, 140, 100); strokeWeight(2);
  ellipse(300, 210, 260, 240);

  // 귀 
  ellipse(165, 220, 35, 45); 
  ellipse(432, 215, 32, 42); 

  // 머리카락 
  fill(50, 30, 10); noStroke();
  arc(300, 120, 260, 180, PI, TWO_PI);
  rect(170, 90, 260, 60);
  // 앞머리 
  triangle(180, 150, 205, 110, 225, 150);
  triangle(230, 145, 260, 100, 290, 148);
  triangle(300, 150, 335, 105, 365, 145);
  triangle(375, 148, 400, 115, 420, 150);

  // 눈썹 
  stroke(50, 30, 10); strokeWeight(5);
  line(215, 175, 260, 168); // 왼쪽
  line(340, 165, 385, 175); // 오른쪽

  // 눈 흰자
  fill(255); stroke(60, 40, 20); strokeWeight(2);
  ellipse(240, 200, 50, 35);
  ellipse(360, 198, 52, 36);

  // 눈동자 
  fill(50, 30, 10); noStroke();
  ellipse(242, 202, 25, 28);
  ellipse(363, 200, 26, 28);
  fill(255); // 반짝임
  ellipse(248, 195, 8, 8);
  ellipse(368, 193, 8, 8);

  // 코 
  fill(240, 190, 150); stroke(200, 150, 110); strokeWeight(1.5);
  ellipse(300, 235, 25, 18);

  // 입 
  fill(220, 100, 100); stroke(150, 50, 50); strokeWeight(2);
  arc(300, 270, 100, 60, 0, PI); // 입술
  fill(255); noStroke();
  arc(300, 272, 85, 40, 0, PI); // 하얀 이

  // 볼터치
  fill(255, 180, 180, 150); noStroke();
  ellipse(210, 255, 50, 30);
  ellipse(390, 250, 55, 32);

  // 안경 
  noFill(); stroke(60); strokeWeight(3);
  rect(205, 182, 80, 50, 8);
  rect(315, 180, 82, 52, 10);
  line(285, 208, 315, 205); // 브릿지
  line(205, 208, 175, 202); // 왼쪽 다리
  line(397, 205, 425, 200); // 오른쪽 다리

  // 귀걸이 
  fill(255, 215, 0); stroke(180, 150, 0); strokeWeight(1.5);
  ellipse(155, 240, 12, 12);
  ellipse(155, 255, 8, 8);

  // 과제 2
  fill(80); noStroke(); textSize(12);
  text("Assignment #2 - Caricature", 20, 385);
}
