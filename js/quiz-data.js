const quizData = [
    {
        setId: "set1",
        title: "Aptitude Set 1: Time and Work",
        questions: [
            {
                q: "A can do a piece of work in 10 days, and B can do the same work in 15 days. If they work together, in how many days will they finish the work?",
                options: ["5 days", "6 days", "8 days", "10 days"],
                correct: 1,
                explanation: "1/A + 1/B = 1/10 + 1/15 = 5/30 = 1/6. Therefore, 6 days."
            },
            {
                q: "If 10 men can complete a piece of work in 15 days, how many men are required to complete the same work in 5 days?",
                options: ["20", "25", "30", "40"],
                correct: 2,
                explanation: "M1*D1 = M2*D2 => 10*15 = M2*5 => M2 = 30 men."
            },
            {
                q: "A can do a work in 20 days. He works for 5 days and leaves. B finishes the remaining work in 15 days. How long will B take to complete the entire work alone?",
                options: ["10 days", "15 days", "20 days", "25 days"],
                correct: 2,
                explanation: "A does 5/20 = 1/4 of work. Remaining work = 3/4. B does 3/4 work in 15 days. Entire work in B = 15 * (4/3) = 20 days."
            },
            {
                q: "Pipe A can fill a tank in 12 hours and Pipe B can fill it in 15 hours. If both are opened together, how much time will they take to fill the tank?",
                options: ["6 hours 20 mins", "6 hours 40 mins", "7 hours 30 mins", "8 hours"],
                correct: 1,
                explanation: "1/A + 1/B = 1/12 + 1/15 = 9/60 = 3/20. Total time = 20/3 hours = 6 hours and 40 mins."
            },
            {
                q: "A is twice as good a workman as B and together they finish a piece of work in 18 days. In how many days will A alone finish the work?",
                options: ["27 days", "36 days", "54 days", "60 days"],
                correct: 0,
                explanation: "A's 1 day work = 2 * B's 1 day work. (A+B)'s 1 day work = 3 * B's 1 day work = 1/18. B's 1 day work = 1/54. A's 1 day work = 2/54 = 1/27 => 27 days."
            }
        ]
    },
    {
        setId: "set2",
        title: "Aptitude Set 2: Time, Speed and Distance",
        questions: [
            {
                q: "A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?",
                options: ["120 metres", "150 metres", "180 metres", "324 metres"],
                correct: 1,
                explanation: "Speed = 60 * 5/18 = 50/3 m/sec. Length = Speed * Time = (50/3) * 9 = 150 metres."
            },
            {
                q: "A person crosses a 600 m long street in 5 minutes. What is his speed in km per hour?",
                options: ["3.6", "7.2", "8.4", "10"],
                correct: 1,
                explanation: "Distance = 600m. Time = 5*60 = 300 sec. Speed = 600/300 = 2 m/s. In km/hr = 2 * 18/5 = 7.2 km/hr."
            },
            {
                q: "If a person walks at 14 km/hr instead of 10 km/hr, he would have walked 20 km more. The actual distance travelled by him is:",
                options: ["50 km", "56 km", "70 km", "80 km"],
                correct: 0,
                explanation: "Let actual distance be x. Time taken = x/10 = (x+20)/14. 14x = 10x + 200 => 4x = 200 => x = 50 km."
            },
            {
                q: "A train 125 m long passes a man, running at 5 km/hr in the same direction, in 10 seconds. The speed of the train is:",
                options: ["45 km/hr", "50 km/hr", "54 km/hr", "55 km/hr"],
                correct: 1,
                explanation: "Relative speed = 125/10 = 12.5 m/s = 12.5 * 18/5 = 45 km/hr. Train speed - 5 = 45 => Train speed = 50 km/hr."
            },
            {
                q: "Two trains of length 150m and 100m are running in opposite directions at 45km/hr and 45km/hr. Time taken by them to cross each other is:",
                options: ["5 sec", "10 sec", "15 sec", "20 sec"],
                correct: 1,
                explanation: "Total relative speed = 45+45=90km/h = 25m/s. Total distance = 250m. Time = 250/25 = 10 seconds."
            }
        ]
    },
    {
        setId: "set3",
        title: "Aptitude Set 3: Percentages & Profit/Loss",
        questions: [
            {
                q: "A fruit seller had some apples. He sells 40% apples and still has 420 apples. Originally, he had:",
                options: ["588 apples", "600 apples", "672 apples", "700 apples"],
                correct: 3,
                explanation: "60% of original apples = 420. => 0.6x = 420 => x = 420 / 0.6 = 700."
            },
            {
                q: "If A's salary is 20% more than B's, then how much percent is B's salary less than A's?",
                options: ["16.66%", "20%", "25%", "33.33%"],
                correct: 0,
                explanation: "Formula: [R / (100+R)] * 100 %. => [20/120] * 100 = 100/6 = 16.66%."
            },
            {
                q: "The cost price of 20 articles is the same as the selling price of x articles. If the profit is 25%, then the value of x is:",
                options: ["15", "16", "18", "25"],
                correct: 1,
                explanation: "Let CP of 1 item be 1. CP of 20 = 20. SP of x = 20. CP of x = x. Profit = (20-x)/x * 100 = 25. => 20-x = x/4 => 80-4x = x => 5x = 80 => x = 16."
            },
            {
                q: "A vendor bought toffees at 6 for a rupee. How many for a rupee must he sell to gain 20%?",
                options: ["3", "4", "5", "6"],
                correct: 2,
                explanation: "CP of 6 toffees = 1 Rs. SP of 6 = 1.20 Rs. SP of 1 = 0.20 Rs. Number of toffees for 1 Rs = 1/0.20 = 5 toffees."
            },
            {
                q: "By selling an article for Rs 100, a man gains Rs 15. His gain percent is:",
                options: ["15%", "12.6%", "17.6%", "20%"],
                correct: 2,
                explanation: "SP = 100. Profit = 15. CP = SP - Profit = 85. Gain % = (15/85)*100 = 17.64%."
            }
        ]
    },
    {
        setId: "set4",
        title: "Aptitude Set 4: Simple & Compound Interest",
        questions: [
            {
                q: "A sum of money at simple interest amounts to Rs. 815 in 3 years and to Rs. 854 in 4 years. The sum is:",
                options: ["Rs 650", "Rs 690", "Rs 698", "Rs 700"],
                correct: 2,
                explanation: "SI for 1 year = 854 - 815 = 39. SI for 3 years = 39*3 = 117. Principal = Amount - SI = 815 - 117 = 698."
            },
            {
                q: "Mr. Thomas invested an amount of Rs. 13,900 divided in two different schemes A and B at the simple interest rate of 14% p.a. and 11% p.a. respectively. If the total amount of simple interest earned in 2 years be Rs. 3508, what was the amount invested in Scheme B?",
                options: ["Rs 6400", "Rs 6500", "Rs 7200", "Rs 7500"],
                correct: 0,
                explanation: "Let B's investment be x. A's is (13900 - x). [(13900-x)*14*2/100] + [x*11*2/100] = 3508. Solving for x yields 6400."
            },
            {
                q: "The difference between simple and compound interests compounded annually on a certain sum of money for 2 years at 4% per annum is Re. 1. The sum is:",
                options: ["Rs 625", "Rs 630", "Rs 640", "Rs 650"],
                correct: 0,
                explanation: "Difference = P(R/100)^2. => 1 = P(4/100)^2 => 1 = P(1/625) => P = 625."
            },
            {
                q: "Compound interest on Rs. 2800 for 1.5 years at 10% per annum, compounded half-yearly is:",
                options: ["Rs 420", "Rs 441", "Rs 441.35", "Rs 441.35"],
                correct: 2,
                explanation: "P=2800, R=5% per half year, T = 3 half years. CI = A-P = 2800*(1.05)^3 - 2800 = 441.35."
            },
            {
                q: "A sum of money doubles itself in 10 years at simple interest. What is the rate of interest?",
                options: ["10%", "12%", "15%", "20%"],
                correct: 0,
                explanation: "Let sum be 100. Double is 200. SI = 100. Rate = (100 * 100) / (100 * 10) = 10%."
            }
        ]
    },    
    {
        setId: "set5",
        title: "Aptitude Set 5: Ratios & Proportions",
        questions: [
            {
                q: "If A : B = 5 : 9 and B : C = 4 : 7, find A : B : C.",
                options: ["20 : 36 : 63", "20 : 35 : 62", "15 : 36 : 45", "10 : 18 : 35"],
                correct: 0,
                explanation: "A:B = 5:9 = 20:36. B:C = 4:7 = 36:63. So, A:B:C = 20:36:63."
            },
            {
                q: "Two numbers are respectively 20% and 50% more than a third number. The ratio of the two numbers is:",
                options: ["2:5", "3:5", "4:5", "6:7"],
                correct: 2,
                explanation: "Let 3rd be 100. 1st is 120, 2nd is 150. Ratio 120:150 = 4:5."
            },
            {
                q: "A sum of money is to be distributed among A, B, C, D in the proportion of 5 : 2 : 4 : 3. If C gets Rs. 1000 more than D, what is B's share?",
                options: ["Rs 500", "Rs 1500", "Rs 2000", "Rs 2500"],
                correct: 2,
                explanation: "Shares are 5x, 2x, 4x, 3x. 4x - 3x = 1000 => x = 1000. B's share = 2x = 2000."
            },
            {
                q: "Seats for Mathematics, Physics and Biology in a school are in the ratio 5 : 7 : 8. There is a proposal to increase these seats by 40%, 50% and 75% respectively. What will be the ratio of increased seats?",
                options: ["2:3:4", "6:7:8", "6:8:9", "2:3:5"],
                correct: 0,
                explanation: "New ratio = (5 * 1.4) : (7 * 1.5) : (8 * 1.75) = 7 : 10.5 : 14. Multiplying by 2 => 14 : 21 : 28 => 2:3:4."
            },
            {
                q: "In a mixture 60 litres, the ratio of milk and water 2 : 1. If this ratio is to be 1 : 2, then the quantity of water to be further added is:",
                options: ["20 litres", "30 litres", "40 litres", "60 litres"],
                correct: 3,
                explanation: "Milk = 40, Water = 20. We want 40 / (20+x) = 1/2. => 20+x = 80 => x = 60."
            }
        ]
    },
    {
        setId: "set6",
        title: "Aptitude Set 6: Ages",
        questions: [
            {
                q: "The sum of ages of 5 children born at the intervals of 3 years each is 50 years. What is the age of the youngest child?",
                options: ["4 years", "8 years", "10 years", "None of these"],
                correct: 0,
                explanation: "Let ages be x, x+3, x+6, x+9, x+12. Sum = 5x + 30 = 50 => 5x = 20 => x = 4."
            },
            {
                q: "A father said to his son, 'I was as old as you are at the present at the time of your birth'. If the father's age is 38 years now, the son's age five years back was:",
                options: ["14 years", "19 years", "33 years", "38 years"],
                correct: 0,
                explanation: "Let son's present age be x. Father's age at son's birth = 38-x. Given 38-x = x => 2x = 38 => x = 19. Age 5 yrs ago = 14."
            },
            {
                q: "A is two years older than B who is twice as old as C. If the total of the ages of A, B and C be 27, then how old is B?",
                options: ["7", "8", "9", "10"],
                correct: 3,
                explanation: "Let C = x. B = 2x. A = 2x + 2. Sum = x + 2x + 2x + 2 = 27 = 5x = 25 => x = 5. B = 10."
            },
            {
                q: "Present ages of Sameer and Anand are in the ratio of 5 : 4 respectively. Three years hence, the ratio of their ages will become 11 : 9. What is Anand's present age in years?",
                options: ["24", "27", "40", "Cannot be determined"],
                correct: 0,
                explanation: "Current: 5x/4x. Future: (5x+3)/(4x+3) = 11/9. => 45x + 27 = 44x + 33 => x = 6. Anand = 4x = 24."
            },
            {
                q: "Six years ago, the ratio of the ages of Kunal and Sagar was 6 : 5. Four years hence, the ratio of their ages will be 11 : 10. What is Sagar's age at present?",
                options: ["16 years", "18 years", "20 years", "Cannot be determined"],
                correct: 0,
                explanation: "6 yrs ago: 6x, 5x. Present: 6x+6, 5x+6. In 4 yrs: 6x+10, 5x+10. (6x+10)/(5x+10)=11/10 => x=2. Sagar present = 5(2)+6 = 16."
            }
        ]
    },
    {
        setId: "set7",
        title: "Aptitude Set 7: Permutation & Combination",
        questions: [
            {
                q: "In how many ways can the letters of the word 'APPLE' be arranged?",
                options: ["60", "120", "240", "360"],
                correct: 0,
                explanation: "Total 5 letters. P repeats 2 times. 5! / 2! = 120 / 2 = 60."
            },
            {
                q: "In how many ways can a committee of 5 members be selected from 6 men and 5 women, consisting of 3 men and 2 women?",
                options: ["100", "200", "150", "250"],
                correct: 1,
                explanation: "Selection = (6C3) * (5C2) = [6!/(3!3!)] * [5!/(2!3!)] = 20 * 10 = 200."
            },
            {
                q: "How many 3-digit numbers can be formed from the digits 2, 3, 5, 6, 7 and 9, which are divisible by 5 and none of the digits is repeated?",
                options: ["5", "10", "15", "20"],
                correct: 3,
                explanation: "Unit place must be 5 (1 way). Tens place can be filled by any of the remaining 5 digits (5 ways). Hundreds place by remaining 4 digits (4 ways). Total 1 * 5 * 4 = 20."
            },
            {
                q: "Out of 7 consonants and 4 vowels, how many words of 3 consonants and 2 vowels can be formed?",
                options: ["210", "1050", "25200", "21400"],
                correct: 2,
                explanation: "Selection = (7C3)*(4C2) = 35 * 6 = 210. Arrangement of these 5 letters = 5! = 120. Total = 210 * 120 = 25200."
            },
            {
                q: "A box contains 2 white, 3 black and 4 red balls. In how many ways can 3 balls be drawn from the box, if at least one black ball is to be included in the draw?",
                options: ["32", "48", "64", "96"],
                correct: 2,
                explanation: "Total drawn = 9C3 = 84. Ways drawing NO black ball (drawing from 6 remaining) = 6C3 = 20. Ways with at least 1 black = 84 - 20 = 64."
            }
        ]
    },
    {
        setId: "set8",
        title: "Aptitude Set 8: Probability",
        questions: [
            {
                q: "Two dice are thrown simultaneously. What is the probability of getting two numbers whose product is even?",
                options: ["1/2", "3/4", "3/8", "5/16"],
                correct: 1,
                explanation: "Odd product only if BOTH dice are odd. Ways = 3 * 3 = 9. Total = 36. Prob odd = 9/36 = 1/4. Prob even = 1 - 1/4 = 3/4."
            },
            {
                q: "A bag contains 2 red, 3 green and 2 blue balls. Two balls are drawn at random. What is the probability that none of the balls drawn is blue?",
                options: ["10/21", "11/21", "2/7", "5/7"],
                correct: 0,
                explanation: "Total 7 balls. Drawn 2. Total outcomes = 7C2 = 21. Non-blue = 5. Outcomes no blue = 5C2 = 10. Probability = 10/21."
            },
            {
                q: "In a class, there are 15 boys and 10 girls. Three students are selected at random. The probability that 1 girl and 2 boys are selected is:",
                options: ["21/46", "25/117", "1/50", "3/25"],
                correct: 0,
                explanation: "Total students = 25. Selection = 25C3 = 2300. 1 girl from 10 and 2 boys from 15 = 10C1 * 15C2 = 10 * 105 = 1050. Prob = 1050/2300 = 21/46."
            },
            {
                q: "Tickets numbered 1 to 20 are mixed up and randomly drawn. What is the probability that the drawn ticket is a multiple of 3 or 5?",
                options: ["1/2", "2/5", "8/15", "9/20"],
                correct: 3,
                explanation: "Multiples of 3 = 3,6,9,12,15,18. Multiples of 5 = 5,10,15,20. Unique multiples = {3,5,6,9,10,12,15,18,20} => 9 tickets. Prob = 9/20."
            },
            {
                q: "What is the probability of getting a sum 9 from two throws of a dice?",
                options: ["1/6", "1/8", "1/9", "1/12"],
                correct: 2,
                explanation: "Pairs for sum 9 = (3,6), (4,5), (5,4), (6,3). Total = 4. 36 total outcomes. Prob = 4/36 = 1/9."
            }
        ]
    },    
    {
        setId: "set9",
        title: "Aptitude Set 9: Averages",
        questions: [
            {
                q: "The average of first 50 natural numbers is:",
                options: ["25.30", "25.5", "25.0", "12.25"],
                correct: 1,
                explanation: "Sum of first n natural numbers is n(n+1)/2. Average is (n+1)/2. 51/2 = 25.5."
            },
            {
                q: "The average weight of 8 persons increases by 2.5 kg when a new person comes in place of one of them weighing 65 kg. What might be the weight of the new person?",
                options: ["76 kg", "76.5 kg", "85 kg", "Data INN"],
                correct: 2,
                explanation: "Total increase in weight = 8 * 2.5 = 20 kg. New person = replaced weight + total increase = 65 + 20 = 85 kg."
            },
            {
                q: "The average of 20 numbers is zero. Of them, at the most, how many may be greater than zero?",
                options: ["0", "1", "10", "19"],
                correct: 3,
                explanation: "To sum to 0, 19 numbers can be strongly positive, assuming the 20th is a large negative number."
            },
            {
                q: "A grocer has a sale of Rs. 6435, Rs. 6927, Rs. 6855, Rs. 7230 and Rs. 6562 for 5 consecutive months. How much sale must he have in the sixth month so that he gets an average sale of Rs. 6500?",
                options: ["Rs. 4991", "Rs. 5991", "Rs. 6001", "Rs. 6991"],
                correct: 0,
                explanation: "Total for 6 months = 6500 * 6 = 39000. Sum of 5 months = 34009. 6th month = 39000 - 34009 = 4991."
            },
            {
                q: "The average of 7 consecutive numbers is 20. The largest of these numbers is:",
                options: ["20", "22", "23", "24"],
                correct: 2,
                explanation: "Let the 7 numbers be x-3, x-2, x-1, x, x+1, x+2, x+3. Average = x = 20. Largest = 20 + 3 = 23."
            }
        ]
    },
    {
        setId: "set10",
        title: "Aptitude Set 10: Fractions and Decimals",
        questions: [
            {
                q: "Which of the following fractions is the largest?",
                options: ["7/8", "13/16", "31/40", "63/80"],
                correct: 0,
                explanation: "Convert denominators to 80: 7/8 = 70/80; 13/16 = 65/80; 31/40 = 62/80; 63/80. 70/80 is largest."
            },
            {
                q: "Expression 0.04 * 0.0162 is equal to:",
                options: ["6.48 * 10^-3", "6.48 * 10^-4", "6.48 * 10^-5", "6.48 * 10^-6"],
                correct: 1,
                explanation: "0.04 * 0.0162 = 0.000648 = 6.48 * 10^-4."
            },
            {
                q: "Evaluate: (0.96)^3 - (0.1)^3 / (0.96)^2 + 0.096 + (0.1)^2",
                options: ["0.86", "0.95", "0.97", "1.06"],
                correct: 0,
                explanation: "Formula a^3 - b^3 / (a^2 + ab + b^2) = a - b. a=0.96, b=0.1. Result = 0.96 - 0.1 = 0.86."
            },
            {
                q: "P is 4 times as big as Q, Q is 1.5 times as big as R, and S is 2.5 times as big as R. R is what fraction of P?",
                options: ["1/6", "1/5", "1/4", "1/3"],
                correct: 0,
                explanation: "P = 4Q, Q = 1.5R. P = 4*(1.5R) = 6R. R/P = 1/6."
            },
            {
                q: "If 1/3 of 1/4 of a number is 15, then 3/10 of that number is:",
                options: ["35", "36", "45", "54"],
                correct: 3,
                explanation: "1/12 * x = 15 => x = 180. 3/10 of 180 = 54."
            }
        ]
    },
    {
        setId: "set11",
        title: "Aptitude Set 11: Boats & Streams",
        questions: [
            {
                q: "A boat can travel with a speed of 13 km/hr in still water. If the speed of the stream is 4 km/hr, find the time taken by the boat to go 68 km downstream.",
                options: ["2 hours", "3 hours", "4 hours", "5 hours"],
                correct: 2,
                explanation: "Downstream speed = 13 + 4 = 17 km/hr. Time = 68/17 = 4 hours."
            },
            {
                q: "A man's speed with the current is 15 km/hr and the speed of the current is 2.5 km/hr. The man's speed against the current is:",
                options: ["8.5 km/hr", "9 km/hr", "10 km/hr", "12.5 km/hr"],
                correct: 2,
                explanation: "Speed of man in still water = 15 - 2.5 = 12.5 km/hr. Speed against current = 12.5 - 2.5 = 10 km/hr."
            },
            {
                q: "A boat running upstream takes 8 hours 48 minutes to cover a certain distance, while it takes 4 hours to cover the same distance running downstream. What is the ratio between the speed of the boat and speed of the water current respectively?",
                options: ["2:1", "3:2", "8:3", "None of these"],
                correct: 2,
                explanation: "Upstream Time = 44/5 hrs, Downstream = 4 hrs. Distance is same. (B-W)*(44/5) = (B+W)*4. => 44B - 44W = 20B + 20W => 24B = 64W => B/W = 64/24 = 8/3."
            },
            {
                q: "If a boat goes 7 km upstream in 42 minutes and the speed of the stream is 3 kmph, then the speed of the boat in still water is:",
                options: ["4.2 km/hr", "9 km/hr", "13 km/hr", "21 km/hr"],
                correct: 2,
                explanation: "Upstream speed = 7 / (42/60) = 10 km/hr. So B - W = 10. Given W = 3, so B = 13 km/hr."
            },
            {
                q: "A man can row at 5 kmph in still water. If the velocity of current is 1 kmph and it takes him 1 hour to row to a place and come back, how far is the place?",
                options: ["2.4 km", "2.5 km", "3 km", "3.6 km"],
                correct: 0,
                explanation: "Down = 6 kmph. Up = 4 kmph. Total time = d/6 + d/4 = 1. => (2d+3d)/12 = 1 => 5d=12 => d=2.4 km."
            }
        ]
    },
    {
        setId: "set12",
        title: "Aptitude Set 12: Surds & Indices",
        questions: [
            {
                q: "Find the value of (2^4 * 3^2) / (6^2)",
                options: ["1", "4", "6", "8"],
                correct: 1,
                explanation: "6^2 = (2*3)^2 = 2^2 * 3^2. So, (2^4 * 3^2) / (2^2 * 3^2) = 2^4 / 2^2 = 2^2 = 4."
            },
            {
                q: "If 3^(x-y) = 27 and 3^(x+y) = 243, then x is equal to:",
                options: ["0", "2", "4", "6"],
                correct: 2,
                explanation: "3^(x-y) = 3^3 => x-y=3. 3^(x+y) = 3^5 => x+y=5. Add equations: 2x = 8 => x = 4."
            },
            {
                q: "Find the largest number among 2^60, 3^48, 4^36, 5^24",
                options: ["2^60", "3^48", "4^36", "5^24"],
                correct: 1,
                explanation: "Rewrite powers using a common multiple of indices (12). (2^5)^12, (3^4)^12, (4^3)^12, (5^2)^12 = 32^12, 81^12, 64^12, 25^12. 81 is the largest, so 3^48 is largest."
            },
            {
                q: "The value of [ (a^-2 b) / (a b^-2) ] ^ (1/3) is:",
                options: ["a/b", "b/a", "ab", "1/ab"],
                correct: 1,
                explanation: "( a^-3 b^3 ) ^ 1/3 = a^-1 b^1 = b/a."
            },
            {
                q: "If (1/5)^3y = 0.008, then find the value of (0.25)^y",
                options: ["0.25", "0.5", "1.0", "0.0625"],
                correct: 0,
                explanation: "(1/5) = 0.2. So (0.2)^3y = (0.2)^3. So 3y = 3 => y = 1. (0.25)^1 = 0.25."
            }
        ]
    },
    {
        setId: "set13",
        title: "Aptitude Set 13: Clocks and Calendars",
        questions: [
            {
                q: "What is the angle between the hour hand and minute hand at 3:40 PM?",
                options: ["120°", "125°", "130°", "135°"],
                correct: 2,
                explanation: "Formula: |30H - 5.5M| = |30(3) - 5.5(40)| = |90 - 220| = |-130| = 130°."
            },
            {
                q: "How many times are the hands of a clock at right angle in a day?",
                options: ["22", "24", "44", "48"],
                correct: 2,
                explanation: "22 times in 12 hours, so 44 times in 24 hours."
            },
            {
                q: "It was Sunday on Jan 1, 2006. What was the day of the week Jan 1, 2010?",
                options: ["Sunday", "Thursday", "Friday", "Saturday"],
                correct: 2,
                explanation: "2006 (odd=1), 2007 (odd=1), 2008 (leap, odd=2), 2009 (odd=1). Total odd days = 5. Sunday + 5 days = Friday."
            },
            {
                q: "The calendar for the year 2007 will be the same for the year:",
                options: ["2014", "2016", "2017", "2018"],
                correct: 3,
                explanation: "Sum of odd days must be divisible by 7. 2007 to 2017 total odd days = 14 (divisible by 7). So 2018 is same as 2007."
            },
            {
                q: "At what time between 4 and 5 o'clock will the hands of a clock be together?",
                options: ["21 9/11 min past 4", "22 min past 4", "20 9/11 min past 4", "None of these"],
                correct: 0,
                explanation: "Angle = 0. 30H - 5.5M = 0 => 30(4) = 5.5M => 120 = 5.5M => M = 120 / (11/2) = 240/11 = 21 9/11 minutes past 4."
            }
        ]
    },    
    {
        setId: "set14",
        title: "Aptitude Set 14: Logarithms",
        questions: [
            {
                q: "If log 2 = 0.3010 and log 3 = 0.4771, the value of log5 512 is:",
                options: ["2.870", "2.967", "3.876", "4.120"],
                correct: 2,
                explanation: "log5 512 = log 512 / log 5 = log(2^9) / log(10/2) = (9 * log 2) / (1 - log 2). (9*0.3010) / (1 - 0.3010) = 2.709 / 0.699 = 3.876."
            },
            {
                q: "If log x(1/8) = -3/2, then x is equal to:",
                options: ["-4", "4", "2", "6"],
                correct: 1,
                explanation: "x^(-3/2) = 1/8. So (x^-1/2)^3 = 2^-3. x^-1/2 = 2^-1. So 1/sqrt(x) = 1/2. sqrt(x) = 2. x = 4."
            },
            {
                q: "Evaluate: log2(log2(log2 16))",
                options: ["0", "1", "2", "3"],
                correct: 1,
                explanation: "log2 16 = 4. Then log2 4 = 2. Then log2 2 = 1."
            },
            {
                q: "Find the value of y, if log(y+1) + log(y-1) = log(3)",
                options: ["1", "2", "3", "4"],
                correct: 1,
                explanation: "log( (y+1)(y-1) ) = log 3. So y^2 - 1 = 3 => y^2 = 4 => y = 2."
            },
            {
                q: "The value of (1/log3 60 + 1/log4 60 + 1/log5 60) is:",
                options: ["0", "1", "2", "60"],
                correct: 1,
                explanation: "log60 3 + log60 4 + log60 5 = log60(3*4*5) = log60 60 = 1."
            }
        ]
    },
    {
        setId: "set15",
        title: "Aptitude Set 15: Mixture and Alligation",
        questions: [
            {
                q: "In what ratio must tea at Rs. 62 per kg be mixed with tea at Rs. 72 per kg so that the mixture must be worth Rs. 64.50 per kg?",
                options: ["3:1", "3:2", "4:3", "5:3"],
                correct: 0,
                explanation: "By ratio of cross diffs: (72 - 64.5) / (64.5 - 62) = 7.5 / 2.5 = 3:1."
            },
            {
                q: "A merchant has 1000 kg of sugar, part of which he sells at 8% profit and the rest at 18% profit. He gains 14% on the whole. The quantity sold at 18% profit is:",
                options: ["400 kg", "560 kg", "600 kg", "640 kg"],
                correct: 2,
                explanation: "(18-14) / (14-8) = 4 / 6 = 2:3. Part at 18% is (3/5)*1000 = 600 kg."
            },
            {
                q: "How much water must be added to 60 liters of milk at 1.5 liters for Rs. 20 so as to have a mixture worth Rs. 10(2/3) a liter?",
                options: ["10 liters", "12 liters", "15 liters", "20 liters"],
                correct: 2,
                explanation: "Cost of 1 L milk = 20/1.5 = Rs. 40/3. Mixture price = 32/3. (40/3 - 32/3)/ (32/3 - 0) = (8/3) / (32/3) = 1/4 (water:milk). For 60L milk, water = 1/4*60 = 15L."
            },
            {
                q: "The gold in two alloys is mixed with silver in ratio 7:22 and 21:37. For an alloy of 25:62 pure gold to silver, they should be mixed in what ratio?",
                options: ["13:8", "8:13", "13:12", "None of these"],
                correct: 0,
                explanation: "Proportion of gold: Alloy 1=7/29. Alloy 2=21/58. Result = 25/87. By cross diffs ratio the simplified fraction yields 13:8."
            },
            {
                q: "A vessel is filled with liquid, 3 parts of which are water and 5 parts syrup. How much of the mixture must be drawn off and replaced with water so that the mixture may be half water and half syrup?",
                options: ["1/3", "1/4", "1/5", "1/7"],
                correct: 1,
                explanation: "Current water = 3/8. Target = 1/2. Let x be fraction drawn. New water = 3/8(1-x) + x = 1/2 => (5/8)x = 1/8 => x = 1/5. Amount of SYRUP was 5 parts. Target is 4 parts. 1 part gone out of 5 originally is 1/5 drawn off. Wait, actually by mixture properties it is 1/5 of the total capacity. Answer 1/5."
            }
        ]
    }
];

window.quizData = quizData;
