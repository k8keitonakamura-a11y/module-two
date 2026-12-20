import type { Question } from '../../types'

export default [
  {
    id: 't2-m1-01', type: 'mc', domain: 'Algebra', skill: 'Linear equations in one variable', difficulty: 'easy',
    prompt: "A group orders lattes at a coffee shop for \\( \\$3.50 \\) each, plus a single delivery fee of \\( \\$2.00 \\). The total charge is \\( \\$23.00 \\). How many lattes did the group order?",
    choices: ["\\( 5 \\)", "\\( 6 \\)", "\\( 7 \\)", "\\( 8 \\)"], answer: 1,
    explanation: "Let \\( n \\) be the number of lattes. Then \\( 3.5n + 2 = 23 \\), so \\( 3.5n = 21 \\) and \\( n = 6 \\). Choice C is the number you get by thinking 7 lattes fit, but \\( 7 \\) lattes cost \\( 7(3.5) + 2 = \\$26.50 \\), which is too much."
  },
  {
    id: 't2-m1-02', type: 'spr', domain: 'Algebra', skill: 'Linear equations in one variable', difficulty: 'easy',
    prompt: "If \\( 4(x - 3) = 2x + 10 \\), what is the value of \\( x \\)?",
    answers: ["11"],
    explanation: "Distribute to get \\( 4x - 12 = 2x + 10 \\). Subtract \\( 2x \\) and add 12: \\( 2x = 22 \\), so \\( x = 11 \\). Check: \\( 4(8) = 32 \\) and \\( 2(11) + 10 = 32 \\)."
  },
  {
    id: 't2-m1-03', type: 'mc', domain: 'Problem-Solving and Data Analysis', skill: 'Percentages', difficulty: 'easy',
    prompt: "A streaming service charges \\( \\$14 \\) per month. Its annual plan costs 15% less than paying the monthly price for 12 months. What is the cost of the annual plan?",
    choices: ["\\( \\$151.20 \\)", "\\( \\$153.00 \\)", "\\( \\$142.80 \\)", "\\( \\$25.20 \\)"], answer: 2,
    explanation: "Twelve months cost \\( 14 \\times 12 = 168 \\) dollars. A 15% discount leaves \\( 168 \\times 0.85 = 142.80 \\) dollars. Choice D is the amount saved, not the price paid."
  },
  {
    id: 't2-m1-04', type: 'mc', domain: 'Advanced Math', skill: 'Equivalent expressions', difficulty: 'easy',
    prompt: "Which expression is equivalent to \\( (x + 3)^2 - 9 \\)?",
    choices: ["\\( x^2 + 6x \\)", "\\( x^2 \\)", "\\( x^2 + 6x + 9 \\)", "\\( x^2 + 9 \\)"], answer: 0,
    explanation: "Expand: \\( (x + 3)^2 = x^2 + 6x + 9 \\). Subtracting 9 gives \\( x^2 + 6x \\). Choice B comes from wrongly squaring each term as \\( x^2 + 9 \\) and then subtracting 9."
  },
  {
    id: 't2-m1-05', type: 'mc', domain: 'Geometry and Trigonometry', skill: 'Right triangles and the Pythagorean theorem', difficulty: 'easy',
    prompt: "Two hiking trails meet at a right angle at a trailhead. One trail is 9 miles long and the other is 12 miles long. A third path connects the far ends of the two trails in a straight line. How long, in miles, is the third path?",
    choices: ["\\( 21 \\)", "\\( 17 \\)", "\\( 13 \\)", "\\( 15 \\)"], answer: 3,
    explanation: "By the Pythagorean theorem, the length is \\( \\sqrt{9^2 + 12^2} = \\sqrt{225} = 15 \\) miles. Choice A is the sum of the two legs, not the straight-line distance."
  },
  {
    id: 't2-m1-06', type: 'mc', domain: 'Algebra', skill: 'Interpreting linear models', difficulty: 'easy',
    prompt: "The population of a town \\( t \\) years after 2020 is modeled by \\( P = 12{,}400 + 350t \\). Which statement is the best interpretation of the number 350 in this model?",
    choices: ["The population increases by 350 people each year.", "The population was 350 people in 2020.", "The population increases by 350% each year.", "The population was 12,400 people in 2020."], answer: 0,
    explanation: "The coefficient of \\( t \\) is the rate of change, so the population grows by 350 people per year. Choice D correctly describes the constant term 12,400, but the question asks about 350."
  },
  {
    id: 't2-m1-07', type: 'mc', domain: 'Advanced Math', skill: 'Function notation', difficulty: 'easy',
    prompt: "The function \\( f \\) is defined by \\( f(x) = 3x^2 - 2x + 1 \\). What is the value of \\( f(2) \\)?",
    choices: ["\\( 7 \\)", "\\( 11 \\)", "\\( 9 \\)", "\\( 33 \\)"], answer: 2,
    explanation: "Substitute 2: \\( f(2) = 3(4) - 2(2) + 1 = 12 - 4 + 1 = 9 \\). Choice D comes from squaring \\( 3 \\times 2 \\) instead of just 2."
  },
  {
    id: 't2-m1-08', type: 'mc', domain: 'Algebra', skill: 'Systems of linear equations', difficulty: 'medium',
    prompt: "A coffee shop sells small cups for \\( \\$3 \\) and large cups for \\( \\$4 \\). On one morning it sold 50 cups for a total of \\( \\$180 \\). How many large cups were sold?",
    choices: ["\\( 20 \\)", "\\( 25 \\)", "\\( 35 \\)", "\\( 30 \\)"], answer: 3,
    explanation: "Let \\( s \\) and \\( l \\) be the numbers of small and large cups. Then \\( s + l = 50 \\) and \\( 3s + 4l = 180 \\). Substituting \\( s = 50 - l \\) gives \\( 150 + l = 180 \\), so \\( l = 30 \\). Choice A is the number of small cups."
  },
  {
    id: 't2-m1-09', type: 'spr', domain: 'Algebra', skill: 'Linear equations in one variable', difficulty: 'medium',
    prompt: "A chemist has 60 mL of a solution that is 50% acid. She adds \\( x \\) mL of a solution that is 20% acid, and the resulting mixture is 30% acid. What is the value of \\( x \\)?",
    answers: ["120"],
    explanation: "The acid in the mixture is \\( 0.5(60) + 0.2x = 30 + 0.2x \\), and the mixture has volume \\( 60 + x \\), so \\( 30 + 0.2x = 0.3(60 + x) = 18 + 0.3x \\). Then \\( 12 = 0.1x \\), so \\( x = 120 \\)."
  },
  {
    id: 't2-m1-10', type: 'mc', domain: 'Algebra', skill: 'Linear inequalities in one variable', difficulty: 'medium',
    prompt: "A streaming plan costs \\( \\$8 \\) per month plus \\( \\$2.50 \\) for each movie rental. A subscriber wants to spend no more than \\( \\$30 \\) in one month. What is the greatest number of movies the subscriber can rent?",
    choices: ["\\( 9 \\)", "\\( 8 \\)", "\\( 11 \\)", "\\( 12 \\)"], answer: 1,
    explanation: "We need \\( 8 + 2.5r \\le 30 \\), so \\( r \\le 8.8 \\). Only whole rentals count, so the greatest number is 8. Choice A rounds 8.8 up, but 9 rentals would cost \\( \\$30.50 \\), which is over budget."
  },
  {
    id: 't2-m1-11', type: 'mc', domain: 'Problem-Solving and Data Analysis', skill: 'Sample statistics and inference', difficulty: 'medium',
    prompt: "A town has 18,000 residents. In a random sample of 400 residents, 148 said they support building a new park. Based on this sample, which is the best estimate of the number of residents of the town who support the park?",
    choices: ["\\( 6{,}660 \\)", "\\( 5{,}400 \\)", "\\( 2{,}664 \\)", "\\( 8{,}100 \\)"], answer: 0,
    explanation: "The sample proportion is \\( 148 \\div 400 = 0.37 \\). Applying it to the town gives \\( 0.37 \\times 18{,}000 = 6{,}660 \\). Choice C multiplies 148 by 18, which ignores that the sample has 400 people, not 1,000."
  },
  {
    id: 't2-m1-12', type: 'mc', domain: 'Advanced Math', skill: 'Exponential functions', difficulty: 'medium',
    prompt: "A streaming service had 50,000 subscribers at the start of the year. Its subscriber count then decreased by 6% each month. Which function gives the number of subscribers \\( m \\) months after the start of the year?",
    choices: ["\\( 50{,}000(0.06)^m \\)", "\\( 50{,}000(1.06)^m \\)", "\\( 50{,}000(0.94)^m \\)", "\\( 50{,}000 - 0.06m \\)"], answer: 2,
    explanation: "A 6% decrease each month multiplies the count by \\( 1 - 0.06 = 0.94 \\), so the model is \\( 50{,}000(0.94)^m \\). Choice A uses the decay rate itself as the factor, and choice D describes a linear change, not a percentage change."
  },
  {
    id: 't2-m1-13', type: 'spr', domain: 'Advanced Math', skill: 'Quadratic equations', difficulty: 'medium',
    prompt: "The equation \\( (x - 2)^2 = 49 \\) has two solutions. What is the sum of the two solutions?",
    answers: ["4"],
    explanation: "Taking square roots gives \\( x - 2 = 7 \\) or \\( x - 2 = -7 \\), so \\( x = 9 \\) or \\( x = -5 \\). Their sum is \\( 9 + (-5) = 4 \\)."
  },
  {
    id: 't2-m1-14', type: 'spr', domain: 'Geometry and Trigonometry', skill: 'Right triangle trigonometry', difficulty: 'medium',
    prompt: "In right triangle \\( ABC \\), angle \\( C \\) is the right angle, \\( \\sin A = \\frac{3}{5} \\), and \\( AB = 40 \\). What is the length of \\( \\overline{BC} \\)?",
    answers: ["24"],
    explanation: "Side \\( BC \\) is opposite angle \\( A \\) and \\( AB \\) is the hypotenuse, so \\( \\sin A = \\frac{BC}{AB} \\). Then \\( BC = 40 \\times \\frac{3}{5} = 24 \\)."
  },
  {
    id: 't2-m1-15', type: 'mc', domain: 'Algebra', skill: 'Linear functions', difficulty: 'medium',
    prompt: "A coffee shop's cost \\( c \\), in dollars, to buy \\( p \\) pounds of beans is linear. Buying 10 pounds costs \\( \\$85 \\) and buying 25 pounds costs \\( \\$190 \\). Which equation gives \\( c \\) in terms of \\( p \\)?",
    choices: ["\\( c = 7p + 85 \\)", "\\( c = 8.5p \\)", "\\( c = 15p + 7 \\)", "\\( c = 7p + 15 \\)"], answer: 3,
    explanation: "The slope is \\( \\frac{190 - 85}{25 - 10} = 7 \\). Using the point \\( (10, 85) \\): \\( 85 = 7(10) + b \\), so \\( b = 15 \\). Choice B passes through \\( (10, 85) \\) but gives \\( 212.5 \\) at 25 pounds, not 190."
  },
  {
    id: 't2-m1-16', type: 'mc', domain: 'Algebra', skill: 'Systems of linear equations', difficulty: 'hard',
    prompt: "\\( kx + 3y = 12 \\)\n\\( 4x + 6y = 30 \\)\n\nIn the system of equations above, \\( k \\) is a constant. For which value of \\( k \\) does the system have no solution?",
    choices: ["\\( 2 \\)", "\\( 3 \\)", "\\( 4 \\)", "\\( 6 \\)"], answer: 0,
    explanation: "Dividing the second equation by 2 gives \\( 2x + 3y = 15 \\). If \\( k = 2 \\), the lines have the same slope but different constants (12 and 15), so they are parallel and never meet. For \\( k = 4 \\) or \\( k = 6 \\) the slopes differ, so the system has exactly one solution."
  },
  {
    id: 't2-m1-17', type: 'spr', domain: 'Advanced Math', skill: 'Quadratic equations and the discriminant', difficulty: 'hard',
    prompt: "The equation \\( 2x^2 - 12x + k = 0 \\), where \\( k \\) is a constant, has exactly one real solution. What is the value of \\( k \\)?",
    answers: ["18"],
    explanation: "One real solution means the discriminant is zero: \\( (-12)^2 - 4(2)(k) = 144 - 8k = 0 \\), so \\( k = 18 \\). Check: \\( 2x^2 - 12x + 18 = 2(x - 3)^2 \\), which has only \\( x = 3 \\)."
  },
  {
    id: 't2-m1-18', type: 'mc', domain: 'Advanced Math', skill: 'Rational equations', difficulty: 'hard',
    prompt: "\\( \\frac{x}{x - 3} = \\frac{3}{x - 3} + 2 \\)\n\nHow many solutions does the equation above have?",
    choices: ["\\( 1 \\)", "\\( 0 \\)", "\\( 2 \\)", "Infinitely many"], answer: 1,
    explanation: "For \\( x \\ne 3 \\), subtract the fractions: \\( \\frac{x - 3}{x - 3} = 1 \\), so the equation becomes \\( 1 = 2 \\), which is false. Multiplying through by \\( x - 3 \\) gives \\( x = 3 + 2(x - 3) \\), so \\( x = 3 \\), but that value makes the denominators zero and is extraneous. The equation has no solution."
  },
  {
    id: 't2-m1-19', type: 'mc', domain: 'Advanced Math', skill: 'Exponential growth', difficulty: 'hard',
    prompt: "In a science lab, a bacteria culture doubles every 3 hours. The number of bacteria \\( t \\) hours after the start is \\( N = 500 \\cdot 2^{t/3} \\). Which is closest to the percent by which the culture grows each hour?",
    choices: ["12%", "33%", "26%", "67%"], answer: 2,
    explanation: "Each hour the culture is multiplied by \\( 2^{1/3} \\approx 1.26 \\), which is about a 26% increase per hour. Choice B divides 100% by 3, which ignores compounding."
  },
  {
    id: 't2-m1-20', type: 'mc', domain: 'Problem-Solving and Data Analysis', skill: 'Percent change', difficulty: 'hard',
    prompt: "A streaming service raised its monthly price by 30%. A week later, it gave all subscribers a 10% discount off the new price. After both changes the price is \\( \\$46.80 \\). What was the original price?",
    choices: ["\\( \\$36.00 \\)", "\\( \\$39.00 \\)", "\\( \\$42.12 \\)", "\\( \\$40.00 \\)"], answer: 3,
    explanation: "With original price \\( P \\), the final price is \\( P(1.30)(0.90) = 1.17P \\). So \\( P = 46.80 \\div 1.17 = 40 \\). Choice B treats the two changes as a net 20% increase, which is wrong because the 10% applies to the larger price."
  },
  {
    id: 't2-m1-21', type: 'mc', domain: 'Problem-Solving and Data Analysis', skill: 'Margin of error', difficulty: 'hard',
    prompt: "A park ranger took a random sample of 250 hikers on a trail and found a mean hiking time of 3.4 hours. The margin of error for a 95% confidence level was 0.3 hours. Which statement is best supported by this information?",
    choices: ["About 95% of all hikers on the trail take between 3.1 and 3.7 hours.", "It is plausible that the mean hiking time for all hikers on the trail is between 3.1 and 3.7 hours.", "The mean hiking time for all hikers on the trail is exactly 3.4 hours.", "Every hiker in the sample took between 3.1 and 3.7 hours."], answer: 1,
    explanation: "The interval \\( 3.4 \\pm 0.3 \\) is a range of plausible values for the population mean, so the mean for all hikers is plausibly between 3.1 and 3.7 hours. Choice A confuses the interval for the mean with the spread of individual times, and choice C treats a sample estimate as exact."
  },
  {
    id: 't2-m1-22', type: 'mc', domain: 'Geometry and Trigonometry', skill: 'Circles in the coordinate plane', difficulty: 'hard',
    prompt: "The equation \\( x^2 + y^2 - 6x + 10y + 18 = 0 \\) represents a circle in the \\( xy \\)-plane. What is the radius of the circle?",
    choices: ["\\( 2 \\)", "\\( 8 \\)", "\\( 4 \\)", "\\( 16 \\)"], answer: 2,
    explanation: "Complete the square: \\( (x - 3)^2 + (y + 5)^2 = -18 + 9 + 25 = 16 \\). The radius is \\( \\sqrt{16} = 4 \\). Choice D is the value of \\( r^2 \\), not the radius."
  },
] satisfies Question[]
