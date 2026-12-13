function computeGrade() {
  
  var quiz1 = Number(document.getElementById("quiz1").value);
  var quiz2 = Number(document.getElementById("quiz2").value);
  var quiz3 = Number(document.getElementById("quiz3").value);
  var pt1 = Number(document.getElementById("pt1").value);
  var pt2 = Number(document.getElementById("pt2").value);
  var pt3 = Number(document.getElementById("pt3").value);
  var attendance = Number(document.getElementById("attendance").value);
  var midterm = Number(document.getElementById("midterm").value);

  var quizAverage = (quiz1 + quiz2 + quiz3) / 3;
  var ptAverage = (pt1 + pt2 + pt3) / 3;

  var finalGrade = (quizAverage * 0.2) + (ptAverage * 0.3) + (attendance * 0.1) + (midterm * 0.4);

  var result = document.getElementById("result");
  result.className = "show";
  result.innerHTML = "Quiz Average: " + quizAverage.toFixed(2) + "<br>" +
                     "Performance Task Average: " + ptAverage.toFixed(2) + "<br>" +
                     "Final Grade: " + finalGrade.toFixed(2);
}