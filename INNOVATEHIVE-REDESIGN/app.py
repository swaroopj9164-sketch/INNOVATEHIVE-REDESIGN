"""
InnovateHive Website Redesign
Flask Backend Application

This Flask application serves the redesigned InnovateHive website
with all required sections and modern web development practices.
"""

from flask import Flask, render_template, request, jsonify, redirect, url_for, flash
import os

app = Flask(__name__)
app.secret_key = 'innovatehive_redesign_2025'  # For flash messages

# Configuration
app.config['DEBUG'] = True

# Sample data for dynamic content based on original website
SERVICES_DATA = [
    {
        'title': 'Website Development',
        'description': 'We design stunning, responsive, and user-friendly websites tailored to your business needs.',
        'icon': 'fas fa-laptop-code'
    },
    {
        'title': 'App Development',
        'description': 'Design intuitive and visually stunning app interfaces for Android, iOS, and cross-platform solutions.',
        'icon': 'fas fa-mobile-alt'
    },
    {
        'title': 'Website SEO',
        'description': 'Boost your online presence with our Website SEO services and proven optimization strategies.',
        'icon': 'fas fa-search'
    },
    {
        'title': 'AI Services',
        'description': 'Implement AI technologies like machine learning and predictive analytics to enhance innovation.',
        'icon': 'fas fa-robot'
    },
    {
        'title': 'Graphic Design',
        'description': 'Our team crafts compelling visuals, including logos, branding materials, and social media graphics.',
        'icon': 'fas fa-palette'
    },
    {
        'title': 'Business Analysis',
        'description': 'We provide actionable insights through data analysis, market research, and process optimization.',
        'icon': 'fas fa-chart-line'
    }
]

PROJECTS_DATA = [
    {
        'title': 'Dr. Prajakta Kadam Naigude',
        'description': 'A medical/healthcare site presenting practitioner profile, services, and booking options.',
        'image': 'dr-naigude.svg',
        'technologies': ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
        'url': 'https://drprajaktakadamnaigude.com/',
        'category': 'Healthcare'
    },
    {
        'title': 'Bhaum',
        'description': 'A portal for land records & property document services (e.g. 7/12 extract, village maps) in Maharashtra.',
        'image': 'bhaum.svg',
        'technologies': ['React', 'Node.js', 'MongoDB'],
        'url': 'https://bhaum.in/',
        'category': 'Government Services'
    },
    {
        'title': 'Khavane Kayaks',
        'description': 'An immersive kayaking & nature-adventure website showcasing mangrove routes in Konkan, with scenic visuals and booking features.',
        'image': 'kayaks.svg',
        'technologies': ['Vue.js', 'Django', 'PostgreSQL'],
        'url': 'https://www.khavanekayaks.com/',
        'category': 'Adventure Tourism'
    },
    {
        'title': 'Scuba Diving in Tarkarli',
        'description': 'A full-service scuba and water sports portal offering dive packages, underwater tours, and booking management.',
        'image': 'scuba.svg',
        'technologies': ['Angular', 'Flask', 'SQLite'],
        'url': 'https://scubadivingintarkarli.in/',
        'category': 'Water Sports'
    },
    {
        'title': 'ReMed App',
        'description': 'Remed is an application designed to help users easily manage and rent medical equipment.',
        'image': 'remed-app.svg',
        'technologies': ['React Native', 'Firebase', 'Node.js'],
        'url': '#',
        'category': 'Mobile App'
    },
    {
        'title': 'Sahayak App',
        'description': 'Meet Sahayak, the AI-powered teaching helper. This app automates routine tasks and provides smart insights.',
        'image': 'sahayak-app.svg',
        'technologies': ['Flutter', 'Python', 'AI/ML'],
        'url': '#',
        'category': 'Education Tech'
    }
]

TESTIMONIALS_DATA = [
    {
        'name': 'Rohan Parab',
        'position': 'Owner, Khavane Kayak',
        'testimonial': 'I\'m truly grateful to InnovateHive for their incredible support in bringing my business online. Their hardworking and dedicated team helped me list my business on Google and delivered a customized website exactly as I envisioned.',
        'rating': 5,
        'image': 'rohan-parab.svg'
    },
    {
        'name': 'Dr. Prajakta Kadam Naigude',
        'position': 'Medical Practitioner',
        'testimonial': 'I wholeheartedly thank InnovateHive for crafting my medical website. Their talented, attentive team captured the essence of my practice beautifully—clean design, smooth navigation, and professional appeal.',
        'rating': 5,
        'image': 'dr-prajakta.svg'
    },
    {
        'name': 'Dr. Shrikant Naigude',
        'position': 'Interventional Cardiologist',
        'testimonial': 'I am deeply grateful to InnovateHive for developing my website. Their team demonstrated exceptional professionalism and creativity in translating my vision into a user-friendly, informative platform.',
        'rating': 5,
        'image': 'dr-shrikant.svg'
    },
    {
        'name': 'Rohan Acharekar',
        'position': 'Owner, Blue Adventures',
        'testimonial': 'I want to extend my heartfelt thanks to InnovateHive for developing our incredible scuba diving website. Their highly creative and dedicated team truly understood our brand vision.',
        'rating': 5,
        'image': 'rohan-acharekar.svg'
    },
    {
        'name': 'Dr. Kailas Narale',
        'position': 'Founder, Shree Vishwanivas Ayurveda',
        'testimonial': 'My heartfelt thanks to the InnovateHive team for creating our clinic\'s logo and website. They have beautifully showcased the blend of tradition and modernity of our Ayurvedic services.',
        'rating': 5,
        'image': 'dr-kailas.svg'
    },
    {
        'name': 'Dr. Rohan Vishwasrao',
        'position': 'Medical Professional',
        'testimonial': 'I truly appreciate the outstanding work by the InnovateHive team. They delivered a fully customizable website that met all my expectations, just as promised.',
        'rating': 5,
        'image': 'dr-rohan.svg'
    }
]

BLOG_POSTS = [
    {
        'title': 'Amazon Web Services (AWS): The Ultimate Cloud Computing Platform',
        'excerpt': 'Discover how AWS revolutionizes cloud computing and helps businesses scale efficiently.',
        'author': 'InnovateHive Team',
        'date': '2024-11-20',
        'image': 'blog-aws.svg',
        'url': '/blog/aws-ultimate-cloud-platform'
    },
    {
        'title': 'Welcome to the Cloud – No Umbrella Required',
        'excerpt': 'A comprehensive guide to understanding cloud computing in simple terms.',
        'author': 'InnovateHive Team',
        'date': '2024-11-18',
        'image': 'blog-cloud.svg',
        'url': '/blog/welcome-to-cloud'
    },
    {
        'title': 'The Rise of AI in Cybersecurity: Boon or Bane?',
        'excerpt': 'Exploring the dual nature of AI in cybersecurity and its impact on digital safety.',
        'author': 'InnovateHive Team',
        'date': '2024-11-15',
        'image': 'blog-ai-cybersecurity.svg',
        'url': '/blog/ai-cybersecurity-boon-bane'
    },
    {
        'title': 'How AI is Transforming Digital Marketing',
        'excerpt': 'Learn about the revolutionary impact of artificial intelligence on modern marketing strategies.',
        'author': 'InnovateHive Team',
        'date': '2024-11-12',
        'image': 'blog-ai-marketing.svg',
        'url': '/blog/ai-transforming-digital-marketing'
    },
    {
        'title': 'Data-Driven Decision Making: The Secret Weapon',
        'excerpt': 'Unlock the power of data analytics to make informed business decisions.',
        'author': 'InnovateHive Team',
        'date': '2024-11-10',
        'image': 'blog-data-driven.svg',
        'url': '/blog/data-driven-decision-making'
    },
    {
        'title': 'Website & App Designs Boost Engagement',
        'excerpt': 'Discover design principles that significantly increase user engagement and conversion rates.',
        'author': 'InnovateHive Team',
        'date': '2024-11-08',
        'image': 'blog-design-engagement.svg',
        'url': '/blog/design-boost-engagement'
    }
]

@app.route('/')
def home():
    """Home page route"""
    return render_template('index.html', 
                         services=SERVICES_DATA[:3], 
                         projects=PROJECTS_DATA[:3],
                         testimonials=TESTIMONIALS_DATA[:3],
                         blogs=BLOG_POSTS[:3])

@app.route('/about')
def about():
    """About page route"""
    return render_template('about.html')

@app.route('/services')
def services():
    """Services page route"""
    return render_template('services.html', services=SERVICES_DATA)

@app.route('/projects')
def projects():
    """Projects/Portfolio page route"""
    return render_template('projects.html', projects=PROJECTS_DATA)

@app.route('/blogs')
def blogs():
    """Blog listing page route"""
    return render_template('blogs.html', blogs=BLOG_POSTS)

@app.route('/testimonials')
def testimonials():
    """Client testimonials page route"""
    return render_template('testimonials.html', testimonials=TESTIMONIALS_DATA)

@app.route('/contact')
def contact():
    """Contact page route"""
    return render_template('contact.html')

@app.route('/contact', methods=['POST'])
def contact_submit():
    """Handle contact form submission"""
    try:
        name = request.form.get('name')
        email = request.form.get('email')
        subject = request.form.get('subject')
        message = request.form.get('message')
        
        # Validate form data
        if not all([name, email, subject, message]):
            flash('Please fill in all fields.', 'error')
            return redirect(url_for('contact'))
        
        # Here you would typically save to database or send email
        # For now, we'll just show a success message
        flash(f'Thank you {name}! Your message has been sent successfully. We\'ll get back to you soon.', 'success')
        return redirect(url_for('contact'))
        
    except Exception as e:
        flash('There was an error sending your message. Please try again.', 'error')
        return redirect(url_for('contact'))

@app.route('/api/newsletter', methods=['POST'])
def newsletter_signup():
    """Handle newsletter signup via AJAX"""
    try:
        data = request.get_json()
        email = data.get('email')
        
        if not email:
            return jsonify({'success': False, 'message': 'Email is required.'}), 400
        
        # Here you would typically save to database
        # For now, we'll just return success
        return jsonify({
            'success': True, 
            'message': 'Thank you for subscribing to our newsletter!'
        })
        
    except Exception as e:
        return jsonify({
            'success': False, 
            'message': 'There was an error processing your request.'
        }), 500

@app.route('/sw.js')
def service_worker():
    """Service worker for PWA functionality"""
    return '', 204  # No content response

@app.errorhandler(404)
def page_not_found(error):
    """Handle 404 errors"""
    # Check if it's a static file request
    if request.path.startswith('/static/'):
        # Return a simple 404 for static files without rendering template
        return 'File not found', 404
    return render_template('404.html'), 404

@app.errorhandler(500)
def internal_server_error(error):
    """Handle 500 errors"""
    return render_template('500.html'), 500

# Template filters for better template functionality
@app.template_filter('date')
def date_filter(date_string):
    """Format date string for display"""
    from datetime import datetime
    try:
        date_obj = datetime.strptime(date_string, '%Y-%m-%d')
        return date_obj.strftime('%B %d, %Y')
    except:
        return date_string

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=int(os.environ.get('PORT', 5001)), debug=True)