// AUDIT Quiz JavaScript - Progressive Enhancement
// All functionality works without JavaScript, but enhances UX when available

(function() {
    'use strict';

    // Question navigation
    window.showNextQuestion = function(currentQuestionNum) {
        const currentQuestion = document.querySelector(`[data-question="${currentQuestionNum}"]`);
        const currentInput = currentQuestion.querySelector('input[type="radio"]:checked');
        
        // Validate that an answer is selected
        if (!currentInput) {
            alert('Please select an answer before continuing.');
            return;
        }

        // Hide current question
        currentQuestion.classList.add('hidden');
        currentQuestion.setAttribute('aria-hidden', 'true');
        
        // Show next question
        const nextQuestion = document.querySelector(`[data-question="${currentQuestionNum + 1}"]`);
        if (nextQuestion) {
            nextQuestion.classList.remove('hidden');
            nextQuestion.setAttribute('aria-hidden', 'false');
            // Focus on first radio button for accessibility
            const firstRadio = nextQuestion.querySelector('input[type="radio"]');
            if (firstRadio) {
                firstRadio.focus();
            }
            // Scroll to top of question
            nextQuestion.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    window.showPreviousQuestion = function(currentQuestionNum) {
        const currentQuestion = document.querySelector(`[data-question="${currentQuestionNum}"]`);
        
        // Hide current question
        currentQuestion.classList.add('hidden');
        currentQuestion.setAttribute('aria-hidden', 'true');
        
        // Show previous question
        const prevQuestion = document.querySelector(`[data-question="${currentQuestionNum - 1}"]`);
        if (prevQuestion) {
            prevQuestion.classList.remove('hidden');
            prevQuestion.setAttribute('aria-hidden', 'false');
            // Scroll to top of question
            prevQuestion.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    // Calculate AUDIT score
    function calculateScore() {
        let totalScore = 0;
        
        // Questions 1-8: 0-4 points each
        for (let i = 1; i <= 8; i++) {
            const selected = document.querySelector(`input[name="q${i}"]:checked`);
            if (selected) {
                totalScore += parseInt(selected.value, 10);
            }
        }
        
        // Questions 9-10: 0, 2, or 4 points
        for (let i = 9; i <= 10; i++) {
            const selected = document.querySelector(`input[name="q${i}"]:checked`);
            if (selected) {
                totalScore += parseInt(selected.value, 10);
            }
        }
        
        return totalScore;
    }

    // Get interpretation based on score
    function getInterpretation(score) {
        if (score >= 0 && score <= 7) {
            return {
                level: 'low-risk',
                title: 'Low Risk',
                message: 'Your responses suggest low-risk alcohol consumption patterns.',
                className: 'low-risk'
            };
        } else if (score >= 8 && score <= 14) {
            return {
                level: 'hazardous',
                title: 'Hazardous or Harmful Use',
                message: 'Your responses suggest hazardous or harmful alcohol use. Consider reducing your alcohol consumption and discussing your drinking patterns with a healthcare professional.',
                className: 'hazardous'
            };
        } else if (score >= 15 && score <= 19) {
            return {
                level: 'dependence-moderate',
                title: 'Likely Alcohol Dependence (Moderate)',
                message: 'Your responses suggest a moderate likelihood of alcohol dependence. It is recommended that you consult with a healthcare professional for a comprehensive assessment and support.',
                className: 'dependence-moderate'
            };
        } else {
            return {
                level: 'dependence-severe',
                title: 'Likely Alcohol Dependence (Severe)',
                message: 'Your responses suggest a high likelihood of alcohol dependence. It is strongly recommended that you seek professional help from a healthcare provider or addiction specialist.',
                className: 'dependence-severe'
            };
        }
    }

    // Get recommendations based on score
    function getRecommendations(score) {
        const recommendations = [];
        
        if (score >= 8 && score <= 14) {
            recommendations.push('Consider setting limits on your alcohol consumption');
            recommendations.push('Track your drinking patterns to increase awareness');
            recommendations.push('Identify situations that trigger excessive drinking');
            recommendations.push('Seek support from friends, family, or support groups');
        } else if (score >= 15) {
            recommendations.push('Consult with a healthcare professional or addiction specialist');
            recommendations.push('Consider professional treatment options');
            recommendations.push('Explore support groups such as Alcoholics Anonymous (AA) or SMART Recovery');
            recommendations.push('Develop a plan for reducing or stopping alcohol use');
            recommendations.push('Seek support from family and friends');
        }
        
        return recommendations;
    }

    // Display results
    function displayResults(score) {
        const form = document.getElementById('audit-form');
        const results = document.getElementById('results');
        const scoreValue = document.getElementById('score-value');
        const interpretation = document.getElementById('interpretation');
        const recommendations = document.getElementById('recommendations');
        
        // Hide form
        form.classList.add('hidden');
        
        // Show results
        results.classList.remove('hidden');
        
        // Display score
        scoreValue.textContent = score;
        
        // Get and display interpretation
        const interpretationData = getInterpretation(score);
        interpretation.className = `interpretation ${interpretationData.className}`;
        interpretation.innerHTML = `
            <h3>${interpretationData.title}</h3>
            <p>${interpretationData.message}</p>
        `;
        
        // Display recommendations
        const recs = getRecommendations(score);
        if (recs.length > 0) {
            recommendations.innerHTML = `
                <h3>Recommendations</h3>
                <ul>
                    ${recs.map(rec => `<li>${rec}</li>`).join('')}
                </ul>
            `;
        } else {
            recommendations.innerHTML = `
                <h3>Recommendations</h3>
                <p>Continue to drink responsibly and be mindful of your alcohol consumption patterns.</p>
            `;
        }
        
        // Scroll to results
        results.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
        // Focus on results for screen readers
        results.setAttribute('tabindex', '-1');
        results.focus();
    }

    // Handle form submission
    function handleFormSubmit(event) {
        event.preventDefault();
        
        // Validate all questions are answered
        const allQuestions = document.querySelectorAll('input[type="radio"]');
        const answeredQuestions = new Set();
        
        allQuestions.forEach(input => {
            if (input.checked) {
                const questionName = input.name;
                answeredQuestions.add(questionName);
            }
        });
        
        // Check if all 10 questions are answered
        if (answeredQuestions.size < 10) {
            alert('Please answer all questions before submitting.');
            // Find first unanswered question and show it
            for (let i = 1; i <= 10; i++) {
                const questionInputs = document.querySelectorAll(`input[name="q${i}"]`);
                let answered = false;
                questionInputs.forEach(input => {
                    if (input.checked) answered = true;
                });
                if (!answered) {
                    const question = document.querySelector(`[data-question="${i}"]`);
                    if (question) {
                        // Hide all questions
                        document.querySelectorAll('.question-container').forEach(q => {
                            q.classList.add('hidden');
                            q.setAttribute('aria-hidden', 'true');
                        });
                        // Show the unanswered question
                        question.classList.remove('hidden');
                        question.setAttribute('aria-hidden', 'false');
                        question.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        // Focus on first radio
                        const firstRadio = question.querySelector('input[type="radio"]');
                        if (firstRadio) firstRadio.focus();
                    }
                    break;
                }
            }
            return;
        }
        
        // Calculate and display results
        const score = calculateScore();
        displayResults(score);
    }

    // Share test with friend
    window.shareTest = function() {
        const url = window.location.href.split('?')[0]; // Get clean URL without query params
        const title = 'Free Drunk Test Online – Check Your Drinking in Minutes';
        const text = 'Take the official AUDIT alcohol screening test to assess your drinking patterns.';
        
        // Check if Web Share API is available (mobile devices)
        if (navigator.share) {
            navigator.share({
                title: title,
                text: text,
                url: url
            }).catch(err => {
                console.log('Error sharing:', err);
                // Fallback to clipboard
                copyToClipboard(url);
            });
        } else {
            // Fallback: Copy to clipboard
            copyToClipboard(url);
        }
    };

    // Copy URL to clipboard
    function copyToClipboard(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => {
                alert('Link copied to clipboard! Share it with your friends.');
            }).catch(err => {
                console.error('Failed to copy:', err);
                fallbackCopyToClipboard(text);
            });
        } else {
            fallbackCopyToClipboard(text);
        }
    }

    // Fallback copy method for older browsers
    function fallbackCopyToClipboard(text) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
            alert('Link copied to clipboard! Share it with your friends.');
        } catch (err) {
            console.error('Fallback copy failed:', err);
            alert('Please copy this link manually: ' + text);
        }
        document.body.removeChild(textArea);
    }

    // Email results
    window.emailResults = function() {
        const score = calculateScore();
        const interpretationData = getInterpretation(score);
        const scoreValue = document.getElementById('score-value').textContent;
        
        // Get current page URL
        const pageUrl = window.location.href.split('?')[0];
        
        // Create email subject
        const subject = encodeURIComponent('My AUDIT Alcohol Screening Test Results');
        
        // Create email body with results
        const bodyLines = [
            'My AUDIT Alcohol Screening Test Results',
            '',
            'Score: ' + scoreValue + ' out of 40',
            '',
            'Interpretation: ' + interpretationData.title,
            '',
            interpretationData.message,
            '',
            '---',
            'This screening tool is not a diagnosis. If you have concerns about your alcohol use, please consult with a healthcare professional.',
            '',
            'Take the test yourself: ' + pageUrl
        ];
        
        const body = encodeURIComponent(bodyLines.join('\n'));
        
        // Create mailto link
        const mailtoLink = 'mailto:?subject=' + subject + '&body=' + body;
        
        // Open email client
        window.location.href = mailtoLink;
    };

    // Restart quiz
    window.restartQuiz = function() {
        const form = document.getElementById('audit-form');
        const results = document.getElementById('results');
        
        // Reset form
        form.reset();
        
        // Hide all questions except first
        document.querySelectorAll('.question-container').forEach((q, index) => {
            if (index === 0) {
                q.classList.remove('hidden');
                q.setAttribute('aria-hidden', 'false');
            } else {
                q.classList.add('hidden');
                q.setAttribute('aria-hidden', 'true');
            }
        });
        
        // Hide results
        results.classList.add('hidden');
        
        // Show form
        form.classList.remove('hidden');
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Focus on first question
        const firstQuestion = document.querySelector('[data-question="1"]');
        if (firstQuestion) {
            const firstRadio = firstQuestion.querySelector('input[type="radio"]');
            if (firstRadio) firstRadio.focus();
        }
    };

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    function init() {
        // Attach form submit handler
        const form = document.getElementById('audit-form');
        if (form) {
            form.addEventListener('submit', handleFormSubmit);
        }
        
        // Add keyboard navigation for radio buttons
        const radioButtons = document.querySelectorAll('input[type="radio"]');
        radioButtons.forEach(radio => {
            radio.addEventListener('keydown', function(e) {
                // Allow arrow keys to navigate between radio buttons in the same group
                const group = document.querySelectorAll(`input[name="${this.name}"]`);
                const currentIndex = Array.from(group).indexOf(this);
                
                if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                    e.preventDefault();
                    const nextIndex = (currentIndex + 1) % group.length;
                    group[nextIndex].focus();
                    group[nextIndex].checked = true;
                } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                    e.preventDefault();
                    const prevIndex = (currentIndex - 1 + group.length) % group.length;
                    group[prevIndex].focus();
                    group[prevIndex].checked = true;
                }
            });
        });
    }
})();

