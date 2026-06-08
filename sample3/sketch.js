let blinkTimer = 0;
let isBlinking = false;
let bgColor;
let charX = 0, charY = 0; // 캐릭터 오프셋
let mouthOpen = 1; // 입 크기 배율
let wink = false; // 윙크
let bounceAngle = 0; // 위아래 바운스

function setup() {
  createCanvas(600, 400);
  bgColor = color(220, 240, 255);
}

function draw() {
  background(bgColor);
  bounceAngle += 0.05;
  let bounceY = sin(bounceAngle) * 3; // 자연스러운 위아래 움직임

  // 눈이 마우스를 따라가는 오프셋 계산
  let eyeLX = constrain(map(mouseX, 0, 600, -8, 8), -8, 8);
  let eyeLY = constrain(map(mouseY, 0, 400, -5, 5), -5, 5);

  // 자동 깜빡임
  blinkTimer++;
  if (blinkTimer > 120 && !isBlinking) {
    isBlinking = true;
    blinkTimer = 0;
  }
  if (isBlinking && blinkTimer > 8) {
    isBlinking = false;
    blinkTimer = 0;
  }

  push();
  translate(charX, charY + bounceY);

  // 옷
  fill(100, 150, 200); noStroke();
  rect(180, 320, 240, 100, 15);
  fill(255);
  triangle(260, 320, 300, 360, 220, 380);
  triangle(340, 320, 300, 360, 380, 380);

  // 목
  fill(255, 220, 180);
  rect(270, 275, 60, 50);

  // 얼굴
  stroke(180, 140, 100); strokeWeight(2);
  fill(255, 220, 180);
  ellipse(300, 210, 260, 240);

  // 귀
  ellipse(165, 220, 35, 45);
  ellipse(432, 215, 32, 42);

  // 머리카락
  fill(50, 30, 10); noStroke();
  arc(300, 120, 260, 180, PI, TWO_PI);
  rect(170, 90, 260, 60);
  triangle(180, 150, 205, 110, 225, 150);
  triangle(230, 145, 260, 100, 290, 148);
  triangle(300, 150, 335, 105, 365, 145);
  triangle(375, 148, 400, 115, 420, 150);

  // 눈썹 (감정 표현)
  stroke(50, 30, 10); strokeWeight(5);
  line(215, 175, 260, 168);
  line(340, 165, 385, 175);

  // === 눈 ===
  if (isBlinking) {
    // 깜빡임: 선으로 표현
    stroke(60, 40, 20); strokeWeight(2); noFill();
    line(215, 200, 265, 200);
    if (!wink) line(335, 198, 387, 198);
  } else {
    // 왼쪽 눈 흰자
    fill(255); stroke(60, 40, 20); strokeWeight(2);
    ellipse(240, 200, 50, 35);
    // 왼쪽 눈동자 (마우스 추적)
    fill(50, 30, 10); noStroke();
    ellipse(242 + eyeLX, 202 + eyeLY, 25, 28);
    fill(255);
    ellipse(248 + eyeLX, 195 + eyeLY, 8, 8);
  }

  // 오른쪽 눈 (윙크 가능)
  if (wink || isBlinking) {
    stroke(60, 40, 20); strokeWeight(2); noFill();
    if (wink) {
      // 윙크: 오른쪽 눈만 감음
      line(335, 198, 387, 198);
      // 왼쪽 눈은 정상 (깜빡임 아닐 때)
      if (!isBlinking) {
        fill(255); stroke(60, 40, 20); strokeWeight(2);
        ellipse(240, 200, 50, 35);
        fill(50, 30, 10); noStroke();
        ellipse(242 + eyeLX, 202 + eyeLY, 25, 28);
        fill(255);
        ellipse(248 + eyeLX, 195 + eyeLY, 8, 8);
      }
    }
  }
  if (!wink && !isBlinking) {
    fill(255); stroke(60, 40, 20); strokeWeight(2);
    ellipse(360, 198, 52, 36);
    fill(50, 30, 10); noStroke();
    ellipse(363 + eyeLX, 200 + eyeLY, 26, 28);
    fill(255);
    ellipse(368 + eyeLX, 193 + eyeLY, 8, 8);
  }

  // 코
  fill(240, 190, 150); stroke(200, 150, 110); strokeWeight(1.5);
  ellipse(300, 235, 25, 18);

  // 입 (mouthOpen으로 크기 조절)
  fill(220, 100, 100); stroke(150, 50, 50); strokeWeight(2);
  arc(300, 270, 100, 60 * mouthOpen, 0, PI);
  fill(255); noStroke();
  arc(300, 272, 85, 40 * mouthOpen, 0, PI);

  // 볼터치
  fill(255, 180, 180, 150); noStroke();
  ellipse(210, 255, 50, 30);
  ellipse(390, 250, 55, 32);

  // 안경
  noFill(); stroke(60); strokeWeight(3);
  rect(205, 182, 80, 50, 8);
  rect(315, 180, 82, 52, 10);
  line(285, 208, 315, 205);
  line(205, 208, 175, 202);
  line(397, 205, 425, 200);

  // 귀걸이 
  let earringSwing = sin(bounceAngle * 2) * 3;
  fill(255, 215, 0); stroke(180, 150, 0); strokeWeight(1.5);
  ellipse(155 + earringSwing, 240, 12, 12);
  ellipse(155 + earringSwing, 255, 8, 8);

  // 텍스트
  fill(80); noStroke(); textSize(12);
  text("Assignment #3 - Animated Caricature", 20, 385);

  pop();
}

// ============ 마우스 이벤트 ============
function mousePressed() {
  // 클릭하면 배경색 랜덤 변경
  bgColor = color(random(200, 255), random(200, 255), random(200, 255));
  mouthOpen = 1.5; // 놀란 표정
}

function mouseReleased() {
  mouthOpen = 1; // 원래 표정
}

// ============ 키보드 이벤트 ============
function keyPressed() {
  if (key === 'w' || key === 'W') {
    wink = !wink; // W키로 윙크 토글
  }
  if (keyCode === UP_ARROW) charY -= 10;
  if (keyCode === DOWN_ARROW) charY += 10;
  if (keyCode === LEFT_ARROW) charX -= 10;
  if (keyCode === RIGHT_ARROW) charX += 10;
  if (key === 'r' || key === 'R') {
    // R키로 위치 리셋
    charX = 0; charY = 0;
    bgColor = color(220, 240, 255);
    wink = false;
  }
  if (key === 's' || key === 'S') {
    saveGif('caricature', 5); // 5초짜리 GIF 저장
  }
}
