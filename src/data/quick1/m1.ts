import type { Question } from '../../types'

export default [
  {
    id: 'q1-m1-01', type: 'mc', domain: 'Algebra', skill: 'Linear equations in one variable', difficulty: 'easy',
    prompt: "A pottery studio charges members a monthly fee of $24 plus $7 for each hour of kiln time. In March, a member paid a total of $73. How many hours of kiln time did the member use in March?",
    choices: ["\\( 3 \\)", "\\( 7 \\)", "\\( 14 \\)", "\\( 49 \\)"], answer: 1,
    explanation: "Let \\( h \\) be the number of hours. Then \\( 24 + 7h = 73 \\), so \\( 7h = 49 \\) and \\( h = 7 \\). Choice D is the amount paid for kiln time, in dollars, not the number of hours.",
  },
  {
    id: 'q1-m1-02', type: 'mc', domain: 'Problem-Solving and Data Analysis', skill: 'Percentages', difficulty: 'medium',
    prompt: "A store raises the price of a tent by 25%. A month later, it lowers the new price by 20%. How does the final price compare with the original price?",
    choices: ["It is 5% greater than the original price.", "It is equal to the original price.", "It is 5% less than the original price.", "It is 45% greater than the original price."], answer: 1,
    explanation: "Multiply the original price \\( p \\) by both factors: \\( p(1.25)(0.80) = 1.00p \\), so the final price equals the original. Choice A subtracts 20% from 25%, but the two percentages are taken of different amounts.",
  },
  {
    id: 'q1-m1-03', type: 'mc', domain: 'Advanced Math', skill: 'Quadratic functions', difficulty: 'medium',
    prompt: "The function \\( f \\) is defined by \\( f(x) = x^2 - 6x + 5 \\). What is the minimum value of \\( f(x) \\)?",
    choices: ["\\( -4 \\)", "\\( 1 \\)", "\\( 3 \\)", "\\( 5 \\)"], answer: 0,
    explanation: "Completing the square gives \\( f(x) = (x - 3)^2 - 4 \\), so the least value of \\( f(x) \\) is \\( -4 \\). Choice C is the value of \\( x \\) where the minimum occurs, not the minimum itself.",
  },
  {
    id: 'q1-m1-04', type: 'spr', domain: 'Geometry and Trigonometry', skill: 'Right triangle trigonometry', difficulty: 'medium',
    prompt: "In a right triangle, one of the acute angles measures \\( x° \\), and \\( \\sin(x°) = \\frac{5}{13} \\). What is the value of \\( \\cos(90° - x°) \\)?",
    answers: ["5/13"],
    explanation: "The two acute angles of a right triangle add up to \\( 90° \\), and the sine of one equals the cosine of the other. So \\( \\cos(90° - x°) = \\sin(x°) = \\frac{5}{13} \\). The value \\( \\frac{12}{13} \\) is \\( \\cos(x°) \\), the cosine of the first angle.",
  },
  {
    id: 'q1-m1-05', type: 'mc', domain: 'Algebra', skill: 'Systems of linear equations', difficulty: 'hard',
    prompt: "In the system of equations \\( 3x - 2y = 7 \\) and \\( kx + 8y = 5 \\), \\( k \\) is a constant. If the system has no solution, what is the value of \\( k \\)?",
    choices: ["\\( 12 \\)", "\\( 4 \\)", "\\( -3 \\)", "\\( -12 \\)"], answer: 3,
    explanation: "A system has no solution when the lines are parallel but different. The \\( y \\)-coefficient \\( 8 \\) is \\( -4 \\) times \\( -2 \\), so \\( k = -4(3) = -12 \\). Since \\( -4(7) = -28 \\), not \\( 5 \\), the lines are different. Choice A loses the negative sign.",
  },
] satisfies Question[]
