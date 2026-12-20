import type { Question } from '../../types'

export default [
  {
    id: 't2-m2h-01', type: 'mc', domain: 'Algebra', skill: 'Linear equations in one variable', difficulty: 'easy',
    prompt: "A student takes out a loan of $4,000 at a simple annual interest rate of 5%. No payments are made. After how many years will the total owed, principal plus interest, first equal $5,400?",
    choices: ["\\( 5 \\)", "\\( 6 \\)", "\\( 7 \\)", "\\( 8 \\)"], answer: 2,
    explanation: "Simple interest adds 5% of $4,000, or $200, each year, so the amount owed is \\( 4000 + 200t \\). Setting \\( 4000 + 200t = 5400 \\) gives \\( 200t = 1400 \\), so \\( t = 7 \\). Choice A comes from dividing 1,400 by 280 instead of 200."
  },
  {
    id: 't2-m2h-02', type: 'mc', domain: 'Problem-Solving and Data Analysis', skill: 'Mean, median, and spread', difficulty: 'easy',
    prompt: "The table shows the number of elk counted in a wildlife reserve's annual census. What was the mean number of elk counted per year over these five years?",
    figure: { kind: 'table', title: 'Annual elk census', headers: ['Year', 'Elk counted'], rows: [['2019', '42'], ['2020', '38'], ['2021', '51'], ['2022', '47'], ['2023', '62']] },
    choices: ["\\( 47 \\)", "\\( 48 \\)", "\\( 49 \\)", "\\( 51 \\)"], answer: 1,
    explanation: "The sum is \\( 42 + 38 + 51 + 47 + 62 = 240 \\), and \\( 240 \\div 5 = 48 \\). Choice A is the median (the middle value when the counts are ordered), not the mean."
  },
  {
    id: 't2-m2h-03', type: 'mc', domain: 'Algebra', skill: 'Systems of linear equations in two variables', difficulty: 'medium',
    prompt: "A bridge deck is assembled from two types of steel beams. Each type A beam weighs 3 tons and each type B beam weighs 5 tons. A total of 24 beams is used, with a combined weight of 94 tons. How many type A beams are used?",
    choices: ["\\( 9 \\)", "\\( 11 \\)", "\\( 12 \\)", "\\( 13 \\)"], answer: 3,
    explanation: "Let \\( a \\) and \\( b \\) be the numbers of each type. Then \\( a + b = 24 \\) and \\( 3a + 5b = 94 \\). Substituting \\( a = 24 - b \\) gives \\( 72 + 2b = 94 \\), so \\( b = 11 \\) and \\( a = 13 \\). Choice B is the number of type B beams."
  },
  {
    id: 't2-m2h-04', type: 'mc', domain: 'Advanced Math', skill: 'Quadratic functions and vertex', difficulty: 'medium',
    prompt: "A projectile is launched upward from a platform. Its height, in feet, \\( t \\) seconds after launch is given by \\( h(t) = -16t^2 + 64t + 80 \\). What is the maximum height, in feet, reached by the projectile?",
    choices: ["\\( 144 \\)", "\\( 80 \\)", "\\( 128 \\)", "\\( 160 \\)"], answer: 0,
    explanation: "The maximum occurs at the vertex, where \\( t = -\\frac{64}{2(-16)} = 2 \\). Then \\( h(2) = -64 + 128 + 80 = 144 \\). Choice B is the launch height, \\( h(0) \\)."
  },
  {
    id: 't2-m2h-05', type: 'spr', domain: 'Algebra', skill: 'Linear functions', difficulty: 'medium',
    prompt: "The height, \\( y \\), in meters, of a straight suspension cable above the bridge deck is a linear function of \\( x \\), its horizontal distance in meters from the tower. At \\( x = 2 \\) the height is 7, and at \\( x = 6 \\) the height is 19. What is the height, in meters, of the cable at \\( x = 11 \\)?",
    answers: ["34"],
    explanation: "The slope is \\( \\frac{19 - 7}{6 - 2} = 3 \\). From \\( x = 6 \\) to \\( x = 11 \\) is 5 more meters, so the height rises \\( 5 \\times 3 = 15 \\) from 19, giving 34."
  },
  {
    id: 't2-m2h-06', type: 'mc', domain: 'Algebra', skill: 'Linear inequalities in one variable', difficulty: 'medium',
    prompt: "A crew repairing a bridge charges a fixed fee of $2,400 plus $850 for each day of work. The county's budget for the repair is at most $13,000. What is the greatest whole number of days the crew can work without exceeding the budget?",
    choices: ["\\( 10 \\)", "\\( 11 \\)", "\\( 12 \\)", "\\( 13 \\)"], answer: 2,
    explanation: "The cost inequality is \\( 2400 + 850d \\le 13000 \\), so \\( d \\le \\frac{10600}{850} \\approx 12.47 \\). The greatest whole number is 12, costing $12,600. Thirteen days would cost $13,450, over budget, so choice D is wrong."
  },
  {
    id: 't2-m2h-07', type: 'mc', domain: 'Advanced Math', skill: 'Exponential growth and decay', difficulty: 'medium',
    prompt: "A radioactive sample initially has a mass of 80 milligrams and a half-life of 12 days. Which function gives the mass, in milligrams, of the sample \\( t \\) weeks after the start?",
    choices: ["\\( M(t) = 80\\left(\\frac{1}{2}\\right)^{12t/7} \\)", "\\( M(t) = 80\\left(\\frac{1}{2}\\right)^{7t/12} \\)", "\\( M(t) = 80\\left(\\frac{1}{2}\\right)^{t/12} \\)", "\\( M(t) = 80\\left(\\frac{1}{2}\\right)^{12t} \\)"], answer: 1,
    explanation: "After \\( t \\) weeks, \\( 7t \\) days have passed, so the number of half-lives is \\( \\frac{7t}{12} \\). The mass is \\( 80\\left(\\frac{1}{2}\\right)^{7t/12} \\). Choice C would be correct only if \\( t \\) were measured in days."
  },
  {
    id: 't2-m2h-08', type: 'mc', domain: 'Advanced Math', skill: 'Equivalent expressions', difficulty: 'medium',
    prompt: "Which expression is equivalent to \\( \\frac{x^2 - 9}{x^2 + x - 6} \\) for all \\( x \\) where the expression is defined?",
    choices: ["\\( \\frac{x - 3}{x - 2} \\)", "\\( \\frac{x + 3}{x - 2} \\)", "\\( \\frac{x - 3}{x + 2} \\)", "\\( \\frac{x + 3}{x + 2} \\)"], answer: 0,
    explanation: "Factor: \\( x^2 - 9 = (x - 3)(x + 3) \\) and \\( x^2 + x - 6 = (x + 3)(x - 2) \\). Canceling the common factor \\( x + 3 \\) leaves \\( \\frac{x - 3}{x - 2} \\). Choice C results from a sign error when factoring the denominator."
  },
  {
    id: 't2-m2h-09', type: 'mc', domain: 'Problem-Solving and Data Analysis', skill: 'Percentages', difficulty: 'medium',
    prompt: "The deer population in a reserve increased by 20% from 2019 to 2020, then decreased by 15% from 2020 to 2021. The 2021 population was 2,448. What was the deer population in 2019?",
    choices: ["\\( 2{,}040 \\)", "\\( 2{,}400 \\)", "\\( 2{,}577 \\)", "\\( 2{,}880 \\)"], answer: 1,
    explanation: "The 2021 population equals the 2019 population times \\( 1.20 \\times 0.85 = 1.02 \\). So the 2019 population is \\( 2448 \\div 1.02 = 2400 \\). Choice D is the 2020 population, and choice C wrongly treats the changes as a net 5% decrease."
  },
  {
    id: 't2-m2h-10', type: 'mc', domain: 'Geometry and Trigonometry', skill: 'Right triangle trigonometry', difficulty: 'medium',
    prompt: "In right triangle \\( ABC \\), angle \\( C \\) is the right angle, \\( AB = 65 \\), and \\( \\sin A = \\frac{12}{13} \\). What is the perimeter of triangle \\( ABC \\)?",
    choices: ["\\( 85 \\)", "\\( 90 \\)", "\\( 125 \\)", "\\( 150 \\)"], answer: 3,
    explanation: "Since \\( \\sin A = \\frac{BC}{AB} \\), we get \\( BC = 65 \\times \\frac{12}{13} = 60 \\). Then \\( AC = \\sqrt{65^2 - 60^2} = \\sqrt{625} = 25 \\). The perimeter is \\( 65 + 60 + 25 = 150 \\); the other choices each add only two of the three sides."
  },
  {
    id: 't2-m2h-11', type: 'mc', domain: 'Algebra', skill: 'Systems of linear equations in two variables', difficulty: 'hard',
    prompt: "A wildlife reserve census counted 1,260 zebras and wildebeest combined. Rangers later found that 20% of the zebras and 10% of the wildebeest were wearing tracking collars, for 195 collared animals in all. How many wildebeest were counted?",
    choices: ["\\( 450 \\)", "\\( 540 \\)", "\\( 570 \\)", "\\( 690 \\)"], answer: 2,
    explanation: "Let \\( z \\) and \\( w \\) be the counts. Then \\( z + w = 1260 \\) and \\( 0.2z + 0.1w = 195 \\). Substituting \\( z = 1260 - w \\) gives \\( 252 - 0.1w = 195 \\), so \\( w = 570 \\). Choice D, 690, is the number of zebras."
  },
  {
    id: 't2-m2h-12', type: 'mc', domain: 'Advanced Math', skill: 'Quadratics and the discriminant', difficulty: 'hard',
    prompt: "The line \\( y = 2x + k \\) intersects the parabola \\( y = x^2 - 4x + 7 \\) at exactly one point. What is the value of \\( k \\)?",
    choices: ["\\( -2 \\)", "\\( 2 \\)", "\\( 7 \\)", "\\( 9 \\)"], answer: 0,
    explanation: "Setting the expressions equal gives \\( x^2 - 6x + (7 - k) = 0 \\). One intersection requires a discriminant of zero: \\( 36 - 4(7 - k) = 0 \\), so \\( 7 - k = 9 \\) and \\( k = -2 \\). Choice D is the value of \\( 7 - k \\), not \\( k \\)."
  },
  {
    id: 't2-m2h-13', type: 'mc', domain: 'Algebra', skill: 'Absolute value equations', difficulty: 'hard',
    prompt: "What is the sum of all values of \\( x \\) that satisfy the equation \\( |x - 5| = 2x - 4 \\)?",
    choices: ["\\( -1 \\)", "\\( 1 \\)", "\\( 2 \\)", "\\( 3 \\)"], answer: 3,
    explanation: "Either \\( x - 5 = 2x - 4 \\), giving \\( x = -1 \\), or \\( x - 5 = -(2x - 4) \\), giving \\( x = 3 \\). Checking: \\( x = -1 \\) gives \\( |-6| = 6 \\) but \\( 2x - 4 = -6 \\), so it is extraneous. Only \\( x = 3 \\) works (\\( 2 = 2 \\)), so the sum is 3; choice C adds the extraneous root."
  },
  {
    id: 't2-m2h-14', type: 'mc', domain: 'Problem-Solving and Data Analysis', skill: 'Sample statistics and inference', difficulty: 'hard',
    prompt: "To estimate the number of antelope in a reserve, biologists tagged 150 antelope and released them. Later they captured a random sample of 200 antelope, and 24 of them carried tags. Assuming the proportion of tagged antelope in the sample matches the proportion in the whole population, which is the best estimate of the total antelope population?",
    choices: ["\\( 750 \\)", "\\( 1{,}250 \\)", "\\( 1{,}800 \\)", "\\( 3{,}600 \\)"], answer: 1,
    explanation: "The tagged fraction of the sample is \\( \\frac{24}{200} \\), which should equal \\( \\frac{150}{N} \\). Solving, \\( N = \\frac{150 \\times 200}{24} = 1250 \\). Choice D multiplies 24 by 150 instead of setting up the proportion."
  },
  {
    id: 't2-m2h-15', type: 'spr', domain: 'Algebra', skill: 'Systems with no or infinitely many solutions', difficulty: 'hard',
    prompt: "In the system of equations below, \\( k \\) and \\( m \\) are constants.\n\n\\( kx + 8y = 20 \\)\n\\( 3x + 2y = m \\)\n\nThe system has infinitely many solutions. What is the value of \\( k + m \\)?",
    answers: ["17"],
    explanation: "Multiplying the second equation by 4 gives \\( 12x + 8y = 4m \\). For the equations to describe the same line, \\( k = 12 \\) and \\( 4m = 20 \\), so \\( m = 5 \\). Therefore \\( k + m = 17 \\)."
  },
  {
    id: 't2-m2h-16', type: 'mc', domain: 'Advanced Math', skill: 'Polynomial factors and remainders', difficulty: 'hard',
    prompt: "The polynomial \\( p(x) = x^3 - 4x^2 + kx - 12 \\) is divisible by \\( x - 3 \\), where \\( k \\) is a constant. What is the value of \\( p(-1) \\)?",
    choices: ["\\( -24 \\)", "\\( -12 \\)", "\\( -8 \\)", "\\( 7 \\)"], answer: 0,
    explanation: "Divisibility by \\( x - 3 \\) means \\( p(3) = 27 - 36 + 3k - 12 = 3k - 21 = 0 \\), so \\( k = 7 \\). Then \\( p(-1) = -1 - 4 - 7 - 12 = -24 \\). Choice D is just \\( k \\), and choice C is \\( p(1) \\)."
  },
  {
    id: 't2-m2h-17', type: 'mc', domain: 'Algebra', skill: 'Linear functions and inequalities in context', difficulty: 'hard',
    prompt: "The balance on a loan decreases by the same amount with each monthly payment. After the 10th payment the balance is $16,000, and after the 30th payment the balance is $8,000. After how many payments will the balance first be less than $1,500?",
    choices: ["\\( 45 \\)", "\\( 46 \\)", "\\( 47 \\)", "\\( 50 \\)"], answer: 2,
    explanation: "The balance falls \\( \\frac{16000 - 8000}{20} = 400 \\) per payment, so the starting balance is \\( 16000 + 10(400) = 20000 \\). We need \\( 20000 - 400n < 1500 \\), so \\( n > 46.25 \\). After 46 payments the balance is $1,600, which is not below $1,500, so the first such payment is the 47th."
  },
  {
    id: 't2-m2h-18', type: 'mc', domain: 'Geometry and Trigonometry', skill: 'Circle equations', difficulty: 'hard',
    prompt: "The circle with equation \\( x^2 + y^2 + 8x - 6y + k = 0 \\) has a radius of 7, where \\( k \\) is a constant. What is the value of \\( k \\)?",
    choices: ["\\( -49 \\)", "\\( -24 \\)", "\\( 24 \\)", "\\( 49 \\)"], answer: 1,
    explanation: "Complete the square: \\( (x + 4)^2 + (y - 3)^2 = 25 - k \\). The radius is 7, so \\( 25 - k = 49 \\) and \\( k = -24 \\). Choice D sets \\( k \\) equal to the squared radius instead of subtracting from 25."
  },
  {
    id: 't2-m2h-19', type: 'mc', domain: 'Advanced Math', skill: 'Exponential growth and decay', difficulty: 'hard',
    prompt: "The mass, in milligrams, of a radioactive sample \\( t \\) days after it is prepared is modeled by \\( M(t) = 640\\left(\\frac{1}{2}\\right)^{t/5} \\). Which of the following is closest to the percent by which the mass decreases each day?",
    choices: ["\\( 50\\% \\)", "\\( 20\\% \\)", "\\( 87.1\\% \\)", "\\( 12.9\\% \\)"], answer: 3,
    explanation: "Rewrite the model as \\( 640\\left(2^{-1/5}\\right)^t \\). The daily factor is \\( 2^{-0.2} \\approx 0.871 \\), so the mass keeps about 87.1% each day and decreases by about 12.9%. Choice C is the percent remaining, not the percent lost."
  },
  {
    id: 't2-m2h-20', type: 'spr', domain: 'Problem-Solving and Data Analysis', skill: 'Conditional probability from tables', difficulty: 'hard',
    prompt: "The table shows the animals in a reserve study sorted by zone and by whether they wear a tracking collar. One animal that is not collared is selected at random. What is the probability that it is from the South zone or the East zone?",
    figure: { kind: 'table', title: 'Study animals by zone', headers: ['Zone', 'Collared', 'Not collared'], rows: [['North', '18', '42'], ['South', '27', '63'], ['East', '15', '85']] },
    answers: ["74/95"],
    explanation: "There are \\( 42 + 63 + 85 = 190 \\) animals that are not collared. Of these, \\( 63 + 85 = 148 \\) are from South or East. The probability is \\( \\frac{148}{190} = \\frac{74}{95} \\), or about 0.779."
  },
  {
    id: 't2-m2h-21', type: 'spr', domain: 'Advanced Math', skill: 'Quadratic models', difficulty: 'hard',
    prompt: "A ball is thrown upward, and its height in feet \\( t \\) seconds after release is \\( h(t) = -16t^2 + bt + c \\), where \\( b \\) and \\( c \\) are constants. The height is 84 feet at \\( t = 1 \\) and 100 feet at \\( t = 3 \\). What is the maximum height, in feet, of the ball?",
    answers: ["109"],
    explanation: "From \\( h(1) = 84 \\): \\( b + c = 100 \\). From \\( h(3) = 100 \\): \\( 3b + c = 244 \\). Subtracting gives \\( b = 72 \\) and \\( c = 28 \\). The vertex is at \\( t = \\frac{72}{32} = 2.25 \\), where \\( h = -81 + 162 + 28 = 109 \\)."
  },
  {
    id: 't2-m2h-22', type: 'spr', domain: 'Geometry and Trigonometry', skill: 'Trigonometric relationships', difficulty: 'hard',
    prompt: "In a right triangle, the two acute angles measure \\( (4k)° \\) and \\( (5k - 9)° \\) for some constant \\( k \\). If \\( \\sin(4k°) = \\cos(5k° - 9°) \\) holds, what is the value of \\( k \\)?",
    answers: ["11"],
    explanation: "The acute angles of a right triangle sum to \\( 90° \\), which is why the sine of one equals the cosine of the other. So \\( 4k + 5k - 9 = 90 \\), giving \\( 9k = 99 \\) and \\( k = 11 \\). The angles are \\( 44° \\) and \\( 46° \\)."
  },
] satisfies Question[]
