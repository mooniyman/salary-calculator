//従業員の勤務時間に応じて給与を計算するプログラムを作成せよ。時給は1000円、8時間を超えた分は1.25倍の残業手当を支給すること

function calculateSalary(hoursWorked) {
  //時給:1000円
  const hourlyRate = 1000;

  //通常勤務時間(最大8時間まで)。それ以上は残業扱い。
  const regularHours = Math.min(hoursWorked, 8);

  //残業時間(8時間を超えた分)。0未満にはならないように調整。
  const overtimeHours = Math.max(hoursWorked - 8, 0);

  //給与計算: 通常時間 * 時給 + 残業時間 * 時給 * 1.25(残業手当)
  const salary = (regularHours * hourlyRate) + (overtimeHours * hourlyRate * 1.25);

  //計算結果を返す
  return salary;
}

// 使用例
console.log(calculateSalary(6));  // 通常勤務6時間のみ: 6 * 1000 = 6000円
console.log(calculateSalary(10)); 
//通常勤務8時間:8 * 1000 = 8000円
//残業2時間:2 * 1000 * 1.25 = 2500円
//合計:8000円 + 2500円 = 10500円