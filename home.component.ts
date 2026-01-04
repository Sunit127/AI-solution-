import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface Feature {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  icon: string;
  gradient: string;
  delay: string;
  image: string;
  details: {
    fullDescription: string;
    benefits: string[];
    technologies: string[];
  };
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-bg">
        <div class="hero-shape hero-shape-1"></div>
        <div class="hero-shape hero-shape-2"></div>
        <div class="hero-shape hero-shape-3"></div>
      </div>
      
      <div class="container hero-content">
        <div class="hero-text">
          <div class="hero-badge fade-in-down">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 0L10 6L16 8L10 10L8 16L6 10L0 8L6 6L8 0Z" fill="currentColor"/>
            </svg>
            Leading AI Innovation
          </div>
          <h1 class="hero-title fade-in-up">
            Transform Your Business with
            <span class="gradient-text">AI Solutions</span>
          </h1>
          <p class="hero-subtitle fade-in-up" style="animation-delay: 0.2s">
            Empowering businesses worldwide with cutting-edge artificial intelligence solutions that drive real, measurable results.
          </p>
          <div class="hero-buttons fade-in-up" style="animation-delay: 0.4s">
            <a routerLink="/contact" class="btn btn-hero-primary">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M13 10L8 15L3 10M10 3V14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              Get Started Free
            </a>
            <a routerLink="/events" class="btn btn-hero-secondary">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M8 7V3M16 7V3M7 11H17M5 21H19C20.1046 21 21 20.1046 21 19V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V19C3 20.1046 3.89543 21 5 21Z" stroke="currentColor" stroke-width="2"/>
              </svg>
              View Events
            </a>
          </div>
          <div class="hero-stats fade-in-up" style="animation-delay: 0.6s">
            <div class="stat">
              <div class="stat-number">500+</div>
              <div class="stat-label">Happy Clients</div>
            </div>
            <div class="stat">
              <div class="stat-number">99%</div>
              <div class="stat-label">Satisfaction</div>
            </div>
            <div class="stat">
              <div class="stat-number">24/7</div>
              <div class="stat-label">Support</div>
            </div>
          </div>
        </div>

        <div class="hero-visual fade-in-right">
          <div class="visual-card visual-card-1">
            <div class="card-glow"></div>
            <div class="visual-img-wrapper">
              <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop&q=80" alt="AI Powered">
            </div>
            <h4>AI Powered</h4>
          </div>
          <div class="visual-card visual-card-2">
            <div class="card-glow"></div>
            <div class="visual-img-wrapper">
              <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=300&fit=crop&q=80" alt="Lightning Fast">
            </div>
            <h4>Lightning Fast</h4>
          </div>
          <div class="visual-card visual-card-3">
            <div class="card-glow"></div>
            <div class="visual-img-wrapper">
              <img src="https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&h=300&fit=crop&q=80" alt="Secure">
            </div>
            <h4>Secure</h4>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features-section">
      <div class="container">
        <div class="section-header">
          <div class="section-badge fade-in-up">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="2" y="2" width="12" height="12" rx="3" stroke="currentColor" stroke-width="2"/>
              <path d="M6 8L7 9L10 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            Our Services
          </div>
          <h2 class="section-title fade-in-up" style="animation-delay: 0.1s">
            Why Choose <span class="text-gradient">AI Solutions</span>?
          </h2>
          <p class="section-subtitle fade-in-up" style="animation-delay: 0.2s">
            Cutting-edge technology meets exceptional service to deliver transformative results
          </p>
        </div>

        <div class="features-grid">
          @for (feature of features; track feature.id) {
            <div 
              class="feature-card fade-in-up" 
              [style.animation-delay]="feature.delay"
              (click)="openFeatureModal(feature)"
            >
              <div class="feature-image-wrapper">
                <img [src]="feature.image" [alt]="feature.title" class="feature-image">
                <div class="feature-overlay">
                  <div class="feature-icon-badge" [innerHTML]="feature.icon"></div>
                </div>
              </div>
              
              <div class="feature-content">
                <h3>{{ feature.title }}</h3>
                <p class="feature-desc">{{ feature.shortDescription }}</p>
                
                <div class="feature-benefits-preview">
                  @for (benefit of feature.details.benefits.slice(0, 2); track $index) {
                    <div class="benefit-item">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <circle cx="8" cy="8" r="7" fill="#10b981" opacity="0.1"/>
                        <path d="M11 6L7 10L5 8" stroke="#10b981" stroke-width="2" stroke-linecap="round"/>
                      </svg>
                      <span>{{ benefit }}</span>
                    </div>
                  }
                </div>
                
                <button class="feature-link">
                  View Full Details
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M6 12L10 8L6 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                  </svg>
                </button>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="stats-section">
      <div class="container">
        <div class="stats-grid">
          <div class="stat-card fade-in-up">
            <div class="stat-icon">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <path d="M20 5L25 15L35 20L25 25L20 35L15 25L5 20L15 15L20 5Z" fill="white"/>
              </svg>
            </div>
            <div class="stat-number">500+</div>
            <div class="stat-label">Happy Clients</div>
          </div>
          <div class="stat-card fade-in-up" style="animation-delay: 0.1s">
            <div class="stat-icon">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <rect x="5" y="10" width="30" height="25" rx="3" stroke="white" stroke-width="3"/>
                <path d="M10 5L20 15L30 5" stroke="white" stroke-width="3" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="stat-number">1000+</div>
            <div class="stat-label">Projects Completed</div>
          </div>
          <div class="stat-card fade-in-up" style="animation-delay: 0.2s">
            <div class="stat-icon">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="15" r="8" stroke="white" stroke-width="3"/>
                <path d="M8 35C8 28 13 25 20 25C27 25 32 28 32 35" stroke="white" stroke-width="3" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="stat-number">50+</div>
            <div class="stat-label">Team Members</div>
          </div>
          <div class="stat-card fade-in-up" style="animation-delay: 0.3s">
            <div class="stat-icon">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <path d="M20 5L23 15L33 18L23 21L20 31L17 21L7 18L17 15L20 5Z" stroke="white" stroke-width="3"/>
                <circle cx="20" cy="18" r="4" fill="white"/>
              </svg>
            </div>
            <div class="stat-number">99%</div>
            <div class="stat-label">Satisfaction Rate</div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-card fade-in-up">
          <div class="cta-content">
            <h2>Ready to Transform Your Business?</h2>
            <p>Join hundreds of companies already using AI Solutions to revolutionize their operations and drive unprecedented growth.</p>
            <div class="cta-buttons">
              <a routerLink="/contact" class="btn btn-cta-primary">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M17 8L10 15L3 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
                Start Your Journey
              </a>
              <a routerLink="/events" class="btn btn-cta-secondary">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="10" r="7" stroke="currentColor" stroke-width="2"/>
                  <path d="M10 6V10L13 13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
                Explore Events
              </a>
            </div>
          </div>
          <div class="cta-visual">
            <div class="cta-circle cta-circle-1"></div>
            <div class="cta-circle cta-circle-2"></div>
            <div class="cta-circle cta-circle-3"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Feature Modal -->
    <div class="modal-overlay" *ngIf="selectedFeature" (click)="closeModal()">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <button class="modal-close" (click)="closeModal()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
        
        <div class="modal-image-header">
          <img [src]="selectedFeature.image" [alt]="selectedFeature.title">
          <div class="modal-image-overlay">
            <div class="modal-icon-large" [innerHTML]="selectedFeature.icon"></div>
          </div>
        </div>
        
        <div class="modal-body">
          <div class="modal-title-section">
            <h2>{{ selectedFeature.title }}</h2>
            <p class="modal-subtitle">{{ selectedFeature.description }}</p>
          </div>
          
          <div class="modal-description">
            <h3>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 2C14.42 2 18 5.58 18 10C18 14.42 14.42 18 10 18C5.58 18 2 14.42 2 10C2 5.58 5.58 2 10 2Z" stroke="#667eea" stroke-width="2"/>
                <path d="M10 6V10L13 13" stroke="#667eea" stroke-width="2" stroke-linecap="round"/>
              </svg>
              Overview
            </h3>
            <p>{{ selectedFeature.details.fullDescription }}</p>
          </div>
          
          <div class="modal-benefits">
            <h3>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M16 6L7 15L3 11" stroke="#10b981" stroke-width="2" stroke-linecap="round"/>
              </svg>
              Key Benefits
            </h3>
            <ul>
              @for (benefit of selectedFeature.details.benefits; track $index) {
                <li>
                  <div class="benefit-icon">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <circle cx="10" cy="10" r="9" fill="#10b981" opacity="0.1"/>
                      <path d="M14 7L8 13L6 11" stroke="#10b981" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                  </div>
                  {{ benefit }}
                </li>
              }
            </ul>
          </div>
          
          <div class="modal-technologies">
            <h3>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect x="3" y="3" width="14" height="14" rx="2" stroke="#4facfe" stroke-width="2"/>
                <path d="M7 10L9 12L13 8" stroke="#4facfe" stroke-width="2" stroke-linecap="round"/>
              </svg>
              Technologies Used
            </h3>
            <div class="tech-tags">
              @for (tech of selectedFeature.details.technologies; track $index) {
                <span class="tech-tag">{{ tech }}</span>
              }
            </div>
          </div>
        </div>
        
        <div class="modal-footer">
          <button (click)="closeModal()" class="btn btn-secondary">Close</button>
          <a routerLink="/contact" class="btn btn-primary" (click)="closeModal()">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M17 8L10 15L3 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            Get Started
          </a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    /* Hero Section */
    .hero-section {
      position: relative;
      min-height: 100vh;
      display: flex;
      align-items: center;
      overflow: hidden;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 8rem 0 4rem;
    }

    .hero-bg {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      overflow: hidden;
    }

    .hero-shape {
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.08);
      animation: float 25s infinite ease-in-out;
    }

    .hero-shape-1 {
      width: 500px;
      height: 500px;
      top: -150px;
      right: -150px;
    }

    .hero-shape-2 {
      width: 400px;
      height: 400px;
      bottom: -100px;
      left: -100px;
      animation-delay: -8s;
    }

    .hero-shape-3 {
      width: 300px;
      height: 300px;
      top: 40%;
      left: 5%;
      animation-delay: -15s;
    }

    @keyframes float {
      0%, 100% { transform: translate(0, 0) rotate(0deg) scale(1); }
      33% { transform: translate(30px, -30px) rotate(120deg) scale(1.1); }
      66% { transform: translate(-20px, 20px) rotate(240deg) scale(0.9); }
    }

    .container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .hero-content {
      position: relative;
      z-index: 1;
      display: grid;
      grid-template-columns: 1.1fr 0.9fr;
      gap: 4rem;
      align-items: center;
    }

    .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 1.25rem;
      background: rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.3);
      border-radius: 999px;
      color: white;
      font-size: 0.875rem;
      font-weight: 600;
      margin-bottom: 2rem;
    }

    .hero-title {
      font-size: clamp(2.5rem, 6vw, 4.5rem);
      line-height: 1.1;
      margin-bottom: 1.5rem;
      color: white;
      font-weight: 900;
      letter-spacing: -0.02em;
    }

    .gradient-text {
      display: block;
      background: linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      text-shadow: 0 2px 20px rgba(255, 255, 255, 0.3);
    }

    .hero-subtitle {
      font-size: 1.25rem;
      line-height: 1.8;
      margin-bottom: 2.5rem;
      color: rgba(255, 255, 255, 0.95);
      max-width: 600px;
    }

    .hero-buttons {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
      margin-bottom: 3rem;
    }

    .btn-hero-primary {
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      padding: 1.125rem 2.5rem;
      background: white;
      color: #667eea;
      border-radius: 12px;
      font-weight: 700;
      font-size: 1.0625rem;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      text-decoration: none;
    }

    .btn-hero-primary:hover {
      transform: translateY(-3px);
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.2);
    }

    .btn-hero-secondary {
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      padding: 1.125rem 2.5rem;
      background: rgba(255, 255, 255, 0.15);
      backdrop-filter: blur(10px);
      color: white;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-radius: 12px;
      font-weight: 700;
      font-size: 1.0625rem;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      text-decoration: none;
    }

    .btn-hero-secondary:hover {
      background: rgba(255, 255, 255, 0.25);
      border-color: rgba(255, 255, 255, 0.5);
      transform: translateY(-3px);
    }

    .hero-stats {
      display: flex;
      gap: 3rem;
      padding-top: 2rem;
      border-top: 1px solid rgba(255, 255, 255, 0.2);
    }

    .stat {
      text-align: center;
    }

    .stat-number {
      font-size: 2.5rem;
      font-weight: 900;
      color: white;
      line-height: 1;
      margin-bottom: 0.5rem;
    }

    .stat-label {
      font-size: 0.875rem;
      color: rgba(255, 255, 255, 0.8);
      font-weight: 500;
    }

    .hero-visual {
      display: grid;
      gap: 1.5rem;
      grid-template-columns: 1fr 1fr;
      grid-template-rows: auto auto;
    }

    .visual-card {
      background: rgba(255, 255, 255, 0.12);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 20px;
      padding: 1.5rem;
      text-align: center;
      position: relative;
      overflow: hidden;
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      animation: float-card 6s infinite ease-in-out;
    }

    .visual-card-1 {
      grid-column: 1 / 3;
      animation-delay: 0s;
    }

    .visual-card-2 {
      animation-delay: -2s;
    }

    .visual-card-3 {
      animation-delay: -4s;
    }

    @keyframes float-card {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-15px); }
    }

    .visual-card:hover {
      transform: translateY(-10px) scale(1.02);
      background: rgba(255, 255, 255, 0.18);
      border-color: rgba(255, 255, 255, 0.4);
    }

    .card-glow {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 0.2), transparent);
      opacity: 0;
      transition: opacity 0.3s;
    }

    .visual-card:hover .card-glow {
      opacity: 1;
    }

    .visual-img-wrapper {
      width: 100%;
      height: 140px;
      border-radius: 12px;
      overflow: hidden;
      margin-bottom: 1rem;
    }

    .visual-img-wrapper img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .visual-card h4 {
      color: white;
      font-size: 1.125rem;
      font-weight: 700;
      margin: 0;
    }

    /* Features Section */
    .features-section {
      padding: 8rem 0;
      background: linear-gradient(180deg, #f9fafb 0%, #ffffff 100%);
      position: relative;
    }

    .section-header {
      text-align: center;
      max-width: 800px;
      margin: 0 auto 5rem;
    }

    .section-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 1.25rem;
      background: white;
      border: 2px solid #e5e7eb;
      border-radius: 999px;
      color: #667eea;
      font-size: 0.875rem;
      font-weight: 600;
      margin-bottom: 1.5rem;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    }

    .section-title {
      font-size: clamp(2.25rem, 5vw, 3.5rem);
      margin-bottom: 1.5rem;
      color: #111827;
      font-weight: 900;
      letter-spacing: -0.02em;
    }

    .text-gradient {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .section-subtitle {
      font-size: 1.25rem;
      color: #6b7280;
      line-height: 1.7;
      max-width: 700px;
      margin: 0 auto;
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
      gap: 2.5rem;
    }

    .feature-card {
      background: white;
      border-radius: 24px;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      border: 2px solid transparent;
      cursor: pointer;
      position: relative;
    }

    .feature-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.1), transparent);
      transition: left 0.8s;
      z-index: 1;
    }

    .feature-card:hover::before {
      left: 100%;
    }

    .feature-card:hover {
      transform: translateY(-12px);
      box-shadow: 0 20px 60px rgba(102, 126, 234, 0.25);
      border-color: #667eea;
    }

    .feature-image-wrapper {
      position: relative;
      width: 100%;
      height: 280px;
      overflow: hidden;
    }

    .feature-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .feature-card:hover .feature-image {
      transform: scale(1.1);
    }

    .feature-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.5) 100%);
      display: flex;
      align-items: flex-end;
      padding: 1.5rem;
      opacity: 0;
      transition: opacity 0.3s;
    }

    .feature-card:hover .feature-overlay {
      opacity: 1;
    }

    .feature-icon-badge {
      width: 70px;
      height: 70px;
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      border-radius: 16px;
      padding: 0.75rem;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
      transform: translateY(10px);
      transition: transform 0.3s;
    }

    .feature-card:hover .feature-icon-badge {
      transform: translateY(0);
    }

    .feature-content {
      padding: 2rem;
    }

    .feature-card h3 {
      font-size: 1.625rem;
      margin-bottom: 1rem;
      color: #111827;
      font-weight: 700;
      line-height: 1.3;
    }

    .feature-desc {
      color: #6b7280;
      line-height: 1.7;
      margin-bottom: 1.5rem;
      font-size: 1rem;
    }

    .feature-benefits-preview {
      display: grid;
      gap: 0.875rem;
      margin-bottom: 1.5rem;
      padding: 1.25rem;
      background: #f9fafb;
      border-radius: 12px;
      border-left: 3px solid #10b981;
    }

    .benefit-item {
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      font-size: 0.9375rem;
      color: #374151;
      line-height: 1.5;
    }

    .benefit-item svg {
      flex-shrink: 0;
      margin-top: 0.125rem;
    }

    .feature-link {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      color: #667eea;
      font-weight: 700;
      background: none;
      border: none;
      cursor: pointer;
      font-size: 1rem;
      padding: 0;
      transition: gap 0.3s;
    }

    .feature-card:hover .feature-link {
      gap: 0.875rem;
    }

    .feature-link svg {
      transition: transform 0.3s;
    }

    .feature-card:hover .feature-link svg {
      transform: translateX(4px);
    }

    /* Stats Section */
    .stats-section {
      padding: 6rem 0;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      position: relative;
      overflow: hidden;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2.5rem;
      position: relative;
      z-index: 1;
    }

    .stat-card {
      text-align: center;
      padding: 2.5rem 2rem;
      background: rgba(255, 255, 255, 0.12);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 20px;
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .stat-card:hover {
      transform: translateY(-8px);
      background: rgba(255, 255, 255, 0.18);
      border-color: rgba(255, 255, 255, 0.4);
    }

    .stat-icon {
      margin-bottom: 1.5rem;
    }

    .stat-card .stat-number {
      font-size: 4rem;
      font-weight: 900;
      color: white;
      line-height: 1;
      margin-bottom: 0.75rem;
    }

    .stat-card .stat-label {
      font-size: 1.125rem;
      color: rgba(255, 255, 255, 0.9);
      font-weight: 500;
    }

    /* CTA Section */
    .cta-section {
      padding: 8rem 0;
      background: #ffffff;
    }

    .cta-card {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 32px;
      padding: 5rem 4rem;
      position: relative;
      overflow: hidden;
      display: grid;
      grid-template-columns: 1.2fr 0.8fr;
      gap: 4rem;
      align-items: center;
    }

    .cta-content {
      position: relative;
      z-index: 1;
    }

    .cta-card h2 {
      font-size: clamp(2rem, 4vw, 3.25rem);
      color: white;
      margin-bottom: 1.5rem;
      font-weight: 900;
      line-height: 1.2;
    }

    .cta-card p {
      font-size: 1.25rem;
      color: rgba(255, 255, 255, 0.95);
      margin-bottom: 2.5rem;
      line-height: 1.7;
    }

    .cta-buttons {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .btn-cta-primary {
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      padding: 1.125rem 2.5rem;
      background: white;
      color: #667eea;
      border-radius: 12px;
      font-weight: 700;
      font-size: 1.0625rem;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      text-decoration: none;
    }

    .btn-cta-primary:hover {
      transform: translateY(-3px);
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.2);
    }

    .btn-cta-secondary {
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      padding: 1.125rem 2.5rem;
      background: rgba(255, 255, 255, 0.15);
      backdrop-filter: blur(10px);
      color: white;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-radius: 12px;
      font-weight: 700;
      font-size: 1.0625rem;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      text-decoration: none;
    }

    .btn-cta-secondary:hover {
      background: rgba(255, 255, 255, 0.25);
      border-color: rgba(255, 255, 255, 0.5);
      transform: translateY(-3px);
    }

    .cta-visual {
      position: relative;
      height: 300px;
    }

    .cta-circle {
      position: absolute;
      border-radius: 50%;
      border: 3px solid rgba(255, 255, 255, 0.3);
    }

    .cta-circle-1 {
      width: 200px;
      height: 200px;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      animation: pulse-ring 3s infinite;
    }

    .cta-circle-2 {
      width: 280px;
      height: 280px;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      animation: pulse-ring 3s infinite 1s;
    }

    .cta-circle-3 {
      width: 360px;
      height: 360px;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      animation: pulse-ring 3s infinite 2s;
    }

    @keyframes pulse-ring {
      0% {
        transform: translate(-50%, -50%) scale(0.8);
        opacity: 1;
      }
      100% {
        transform: translate(-50%, -50%) scale(1.2);
        opacity: 0;
      }
    }

    /* Modal */
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.8);
      backdrop-filter: blur(10px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
      padding: 2rem;
      animation: fadeIn 0.3s;
    }

    .modal-content {
      background: white;
      border-radius: 28px;
      max-width: 1000px;
      width: 100%;
      max-height: 90vh;
      overflow-y: auto;
      position: relative;
      animation: slideIn 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      box-shadow: 0 30px 90px rgba(0, 0, 0, 0.4);
    }

    .modal-close {
      position: absolute;
      top: 1.5rem;
      right: 1.5rem;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.3s;
      z-index: 10;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    .modal-close:hover {
      background: white;
      transform: rotate(90deg) scale(1.1);
    }

    .modal-image-header {
      position: relative;
      width: 100%;
      height: 400px;
      overflow: hidden;
      border-radius: 28px 28px 0 0;
    }

    .modal-image-header img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .modal-image-overlay {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 50%;
      background: linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.8) 100%);
      display: flex;
      align-items: flex-end;
      padding: 2.5rem;
    }

    .modal-icon-large {
      width: 100px;
      height: 100px;
      background: white;
      border-radius: 20px;
      padding: 1.25rem;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.3);
    }

    .modal-body {
      padding: 3rem;
    }

    .modal-title-section {
      margin-bottom: 2.5rem;
      padding-bottom: 2rem;
      border-bottom: 2px solid #f3f4f6;
    }

    .modal-title-section h2 {
      font-size: 2.75rem;
      color: #111827;
      font-weight: 900;
      margin-bottom: 1rem;
      line-height: 1.2;
    }

    .modal-subtitle {
      font-size: 1.25rem;
      color: #6b7280;
      line-height: 1.7;
      margin: 0;
    }

    .modal-description {
      margin-bottom: 2.5rem;
    }

    .modal-description h3,
    .modal-benefits h3,
    .modal-technologies h3 {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      font-size: 1.5rem;
      color: #111827;
      margin-bottom: 1.25rem;
      font-weight: 700;
    }

    .modal-description p {
      font-size: 1.125rem;
      color: #4b5563;
      line-height: 1.8;
    }

    .modal-benefits {
      margin-bottom: 2.5rem;
    }

    .modal-benefits ul {
      list-style: none;
      padding: 0;
      display: grid;
      gap: 1.125rem;
    }

    .modal-benefits li {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      font-size: 1.0625rem;
      color: #374151;
      line-height: 1.6;
      padding: 1.25rem;
      background: #f9fafb;
      border-radius: 12px;
      border-left: 3px solid #10b981;
      transition: all 0.3s;
    }

    .modal-benefits li:hover {
      background: #f0fdf4;
      transform: translateX(8px);
    }

    .benefit-icon {
      flex-shrink: 0;
      margin-top: 0.125rem;
    }

    .modal-technologies {
      margin-bottom: 1.5rem;
    }

    .tech-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .tech-tag {
      display: inline-flex;
      padding: 0.625rem 1.25rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border-radius: 999px;
      font-size: 0.875rem;
      font-weight: 600;
      box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
      transition: all 0.3s;
    }

    .tech-tag:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    }

    .modal-footer {
      padding: 2rem 3rem 3rem;
      display: flex;
      gap: 1rem;
      justify-content: flex-end;
      border-top: 2px solid #f3f4f6;
    }

    .btn-secondary {
      padding: 0.875rem 2rem;
      background: #f3f4f6;
      color: #374151;
      border: none;
      border-radius: 10px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
    }

    .btn-secondary:hover {
      background: #e5e7eb;
    }

    .btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.875rem 2rem;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      border: none;
      border-radius: 10px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
      text-decoration: none;
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    }

    /* Animations */
    .fade-in-up {
      animation: fadeInUp 0.6s ease-out backwards;
    }

    .fade-in-down {
      animation: fadeInDown 0.6s ease-out backwards;
    }

    .fade-in-right {
      animation: fadeInRight 0.8s ease-out backwards;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes fadeInDown {
      from {
        opacity: 0;
        transform: translateY(-30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes fadeInRight {
      from {
        opacity: 0;
        transform: translateX(50px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(30px) scale(0.95);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    /* Responsive */
    @media (max-width: 1024px) {
      .hero-content {
        grid-template-columns: 1fr;
        gap: 3rem;
      }

      .hero-visual {
        max-width: 500px;
        margin: 0 auto;
      }

      .cta-card {
        grid-template-columns: 1fr;
        padding: 4rem 3rem;
      }

      .cta-visual {
        display: none;
      }
    }

    @media (max-width: 768px) {
      .hero-section {
        padding: 6rem 0 3rem;
      }

      .hero-stats {
        flex-direction: column;
        gap: 1.5rem;
      }

      .features-grid {
        grid-template-columns: 1fr;
      }

      .stats-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 1.5rem;
      }

      .modal-content {
        margin: 1rem;
      }

      .modal-header,
      .modal-body,
      .modal-footer {
        padding: 2rem 1.5rem;
      }

      .cta-card {
        padding: 3rem 2rem;
      }
    }

    @media (max-width: 480px) {
      .stats-grid {
        grid-template-columns: 1fr;
      }

      .hero-buttons {
        flex-direction: column;
      }

      .btn-hero-primary,
      .btn-hero-secondary {
        width: 100%;
        justify-content: center;
      }
    }
  `]
})
export class HomeComponent implements OnInit, OnDestroy {
  selectedFeature: Feature | null = null;

  features: Feature[] = [
    {
      id: 'ai-assistant',
      title: 'AI Virtual Assistant',
      description: 'Intelligent automation that understands context and responds naturally to your business needs 24/7.',
      shortDescription: 'Smart AI that handles customer queries, automates workflows, and learns continuously.',
      image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&q=80',
      icon: `<svg width="100%" height="100%" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="45" fill="url(#grad-ai)" opacity="0.1"/>
        <path d="M50 20C33.43 20 20 33.43 20 50C20 66.57 33.43 80 50 80C66.57 80 80 66.57 80 50C80 33.43 66.57 20 50 20ZM50 75C36.19 75 25 63.81 25 50C25 36.19 36.19 25 50 25C63.81 25 75 36.19 75 50C75 63.81 63.81 75 50 75Z" fill="url(#grad-ai)"/>
        <circle cx="40" cy="45" r="5" fill="url(#grad-ai)"/>
        <circle cx="60" cy="45" r="5" fill="url(#grad-ai)"/>
        <path d="M35 60C35 60 40 67 50 67C60 67 65 60 65 60" stroke="url(#grad-ai)" stroke-width="3" stroke-linecap="round"/>
        <defs>
          <linearGradient id="grad-ai" x1="0" y1="0" x2="100" y2="100">
            <stop offset="0%" stop-color="#667eea"/>
            <stop offset="100%" stop-color="#764ba2"/>
          </linearGradient>
        </defs>
      </svg>`,
      gradient: 'linear-gradient(135deg, #667eea, #764ba2)',
      delay: '0s',
      details: {
        fullDescription: 'Our AI Virtual Assistant leverages cutting-edge natural language processing and machine learning algorithms to provide intelligent, context-aware responses to your customers. It operates 24/7, handling complex queries, automating repetitive workflows, and continuously learning from interactions to improve service quality.',
        benefits: [
          '24/7 availability with instant response times',
          'Natural language understanding in 100+ languages',
          'Seamless integration with existing systems',
          'Continuous learning and improvement',
          'Reduce operational costs by up to 60%',
          'Handle unlimited concurrent conversations',
          'Sentiment analysis for better insights',
          'Automated escalation when needed'
        ],
        technologies: ['TensorFlow', 'PyTorch', 'GPT-4', 'BERT', 'Transformers', 'NLP', 'Azure AI', 'AWS Lex']
      }
    },
    {
      id: 'rapid-prototyping',
      title: 'Rapid Prototyping',
      description: 'Transform ideas into working prototypes in days, not months. Fast iteration for perfect solutions.',
      shortDescription: 'Launch functional prototypes in 1-2 weeks with our agile development process.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
      icon: `<svg width="100%" height="100%" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="45" fill="url(#grad-speed)" opacity="0.1"/>
        <path d="M50 25L55 45L75 50L55 55L50 75L45 55L25 50L45 45L50 25Z" fill="url(#grad-speed)"/>
        <circle cx="50" cy="50" r="15" stroke="url(#grad-speed)" stroke-width="3"/>
        <defs>
          <linearGradient id="grad-speed" x1="0" y1="0" x2="100" y2="100">
            <stop offset="0%" stop-color="#f093fb"/>
            <stop offset="100%" stop-color="#f5576c"/>
          </linearGradient>
        </defs>
      </svg>`,
      gradient: 'linear-gradient(135deg, #f093fb, #f5576c)',
      delay: '0.1s',
      details: {
        fullDescription: 'Our rapid prototyping service enables you to validate ideas quickly and cost-effectively. Using cutting-edge frameworks combined with agile methodologies, we build functional prototypes that allow you to test concepts with real users before committing to full-scale development.',
        benefits: [
          'Go from concept to prototype in 1-2 weeks',
          'Iterate based on real user feedback',
          'Minimize development risks',
          'Test multiple ideas in parallel',
          'Perfect product-market fit',
          'Interactive prototypes',
          'User testing sessions included',
          'Smooth transition to production'
        ],
        technologies: ['React', 'Vue.js', 'Flutter', 'Figma', 'Adobe XD', 'Node.js', 'Firebase', 'Docker']
      }
    },
    {
      id: 'custom-solutions',
      title: 'Custom AI Solutions',
      description: 'Bespoke artificial intelligence solutions tailored precisely to your unique business challenges.',
      shortDescription: 'AI solutions designed from scratch to solve your specific business problems.',
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80',
      icon: `<svg width="100%" height="100%" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="45" fill="url(#grad-custom)" opacity="0.1"/>
        <rect x="30" y="30" width="40" height="40" rx="5" stroke="url(#grad-custom)" stroke-width="3"/>
        <path d="M40 50L45 55L60 40" stroke="url(#grad-custom)" stroke-width="3" stroke-linecap="round"/>
        <circle cx="50" cy="20" r="4" fill="url(#grad-custom)"/>
        <circle cx="80" cy="50" r="4" fill="url(#grad-custom)"/>
        <circle cx="50" cy="80" r="4" fill="url(#grad-custom)"/>
        <circle cx="20" cy="50" r="4" fill="url(#grad-custom)"/>
        <defs>
          <linearGradient id="grad-custom" x1="0" y1="0" x2="100" y2="100">
            <stop offset="0%" stop-color="#4facfe"/>
            <stop offset="100%" stop-color="#00f2fe"/>
          </linearGradient>
        </defs>
      </svg>`,
      gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)',
      delay: '0.2s',
      details: {
        fullDescription: 'Every business faces unique challenges. We design and develop custom AI systems from the ground up, ensuring perfect alignment with your specific requirements, existing infrastructure, and long-term business goals.',
        benefits: [
          'Solutions built for your unique needs',
          'Full intellectual property ownership',
          'Seamless legacy system integration',
          'Scalable microservices architecture',
          'Dedicated support and SLA',
          'Regular performance monitoring',
          'Complete documentation',
          'Future-proof modular design'
        ],
        technologies: ['Python', 'TensorFlow', 'Keras', 'Scikit-learn', 'PostgreSQL', 'MongoDB', 'Kubernetes', 'AWS']
      }
    },
    {
      id: '24-7-support',
      title: '24/7 Expert Support',
      description: 'Round-the-clock technical support from our expert team to keep your systems running smoothly.',
      shortDescription: 'Global support team available anytime with average 3-minute response time.',
      image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80',
      icon: `<svg width="100%" height="100%" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="45" fill="url(#grad-support)" opacity="0.1"/>
        <circle cx="50" cy="50" r="30" stroke="url(#grad-support)" stroke-width="3"/>
        <path d="M50 30V50L65 60" stroke="url(#grad-support)" stroke-width="3" stroke-linecap="round"/>
        <circle cx="50" cy="20" r="3" fill="url(#grad-support)"/>
        <circle cx="80" cy="50" r="3" fill="url(#grad-support)"/>
        <circle cx="50" cy="80" r="3" fill="url(#grad-support)"/>
        <circle cx="20" cy="50" r="3" fill="url(#grad-support)"/>
        <defs>
          <linearGradient id="grad-support" x1="0" y1="0" x2="100" y2="100">
            <stop offset="0%" stop-color="#43e97b"/>
            <stop offset="100%" stop-color="#38f9d7"/>
          </linearGradient>
        </defs>
      </svg>`,
      gradient: 'linear-gradient(135deg, #43e97b, #38f9d7)',
      delay: '0.3s',
      details: {
        fullDescription: 'Our world-class support team operates across all time zones to provide instant assistance. With certified experts in AI, cloud infrastructure, and software development, we ensure your systems run at peak performance 24/7.',
        benefits: [
          'Expert support available 24/7/365',
          'Average 3-minute response time',
          'Proactive AI-powered monitoring',
          'Regular performance optimization',
          'Dedicated account manager',
          '99.9% first-contact resolution',
          'Monthly health checks',
          'Direct emergency hotline'
        ],
        technologies: ['Zendesk', 'Jira', 'Slack', 'PagerDuty', 'New Relic', 'DataDog', 'Grafana', 'Prometheus']
      }
    },
    {
      id: 'fast-deployment',
      title: 'Lightning Fast Deployment',
      description: 'Quick implementation with minimal disruption to your existing operations and workflows.',
      shortDescription: 'Deploy enterprise AI solutions in days with our automated deployment pipeline.',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
      icon: `<svg width="100%" height="100%" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="45" fill="url(#grad-deploy)" opacity="0.1"/>
        <path d="M30 70L50 20L70 70L50 60L30 70Z" fill="url(#grad-deploy)"/>
        <path d="M35 50L50 30L65 50" stroke="url(#grad-deploy)" stroke-width="3" stroke-linecap="round"/>
        <defs>
          <linearGradient id="grad-deploy" x1="0" y1="0" x2="100" y2="100">
            <stop offset="0%" stop-color="#fa709a"/>
            <stop offset="100%" stop-color="#fee140"/>
          </linearGradient>
        </defs>
      </svg>`,
      gradient: 'linear-gradient(135deg, #fa709a, #fee140)',
      delay: '0.4s',
      details: {
        fullDescription: 'Our streamlined deployment process leverages containerization, infrastructure as code, and CI/CD pipelines to get your AI solutions running in record time with zero downtime.',
        benefits: [
          'Deploy in days, not months',
          'Zero-downtime migration',
          'Comprehensive staff training',
          'Automated CI/CD pipelines',
          'Instant rollback capability',
          'Pre-configured environments',
          'Automated testing',
          'Complete documentation'
        ],
        technologies: ['Docker', 'Kubernetes', 'Jenkins', 'GitLab CI', 'Terraform', 'Ansible', 'Helm', 'ArgoCD']
      }
    },
    {
      id: 'scalable-architecture',
      title: 'Infinitely Scalable',
      description: 'Future-proof cloud-native solutions that scale effortlessly as your business grows.',
      shortDescription: 'Auto-scaling cloud infrastructure that grows with your business needs.',
      image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80',
      icon: `<svg width="100%" height="100%" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="45" fill="url(#grad-scale)" opacity="0.1"/>
        <path d="M30 70L50 30L70 70" stroke="url(#grad-scale)" stroke-width="3" fill="none"/>
        <path d="M35 60L50 40L65 60" stroke="url(#grad-scale)" stroke-width="3" fill="none"/>
        <path d="M40 50L50 35L60 50" stroke="url(#grad-scale)" stroke-width="3" fill="none"/>
        <circle cx="50" cy="50" r="5" fill="url(#grad-scale)"/>
        <defs>
          <linearGradient id="grad-scale" x1="0" y1="0" x2="100" y2="100">
            <stop offset="0%" stop-color="#a8edea"/>
            <stop offset="100%" stop-color="#fed6e3"/>
          </linearGradient>
        </defs>
      </svg>`,
      gradient: 'linear-gradient(135deg, #a8edea, #fed6e3)',
      delay: '0.5s',
      details: {
        fullDescription: 'Built on modern cloud-native architecture with microservices, our solutions automatically scale to meet your demands. Handle 100 or 100 million users with consistent performance.',
        benefits: [
          'Real-time auto-scaling',
          'Handle traffic spikes effortlessly',
          'Pay-as-you-grow pricing',
          'Global CDN reach',
          '99.99% uptime SLA',
          'Multi-region load balancing',
          'Automatic failover',
          'Predictive scaling'
        ],
        technologies: ['AWS', 'Azure', 'Google Cloud', 'CloudFlare', 'Redis', 'ElasticSearch', 'RabbitMQ', 'Nginx']
      }
    }
  ];

  constructor() {}

  ngOnInit() {}

  ngOnDestroy() {
    if (this.selectedFeature) {
      document.body.style.overflow = '';
    }
  }

  openFeatureModal(feature: Feature) {
    this.selectedFeature = feature;
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    this.selectedFeature = null;
    document.body.style.overflow = '';
  }
}