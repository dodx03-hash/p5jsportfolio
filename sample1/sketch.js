function setup() {
  // 600 * 400 사이즈
  createCanvas(600, 400);
  
  background('#FCF9F2'); 

  // [도형 1] 배경 역할을 하는 큰 원
  noStroke();
  fill('#EDD8D5'); 
  ellipse(197, 203, 340, 345); 

  // [도형 2] 캔버스 중심을 가로지르는 메인 사각형
  // rectMode를 써서 레이어링 효과 주기
  rectMode(CENTER);
  fill('#101020'); 
  rect(442, 235, 175, 310); 

  // [도형 3] 포인트가 되는 삼각형 
  fill('#506050');
  triangle(348, 382, 512, 105, 595, 378);

  // [도형 4] 아래쪽에 배치한 노란색 반원
  fill('#E5C67A');
  // PI를 이용해 정확히 반원 그리기
  arc(162, 308, 170, 170, 0, PI); 

  // [도형 5] 테두리 선을 강조한 원
  // 면은 비우고 선 굵기 조절
  noFill();
  stroke('#A0A0B0'); 
  strokeWeight(5.5); 
  circle(438, 132, 115);

  // [도형 6] 십자선 
  stroke('#D9CDCF');
  strokeWeight(1.8);
  line(5, 202, 595, 202); 
  line(302, 5, 302, 395); 
}

// 동적 이미지 아니므로 draw는 비워둠!
function draw() {
}