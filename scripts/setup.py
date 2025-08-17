#!/usr/bin/env python3
"""
Setup script for AgriAdvisor project
"""

import os
import subprocess
import sys

def run_command(command, cwd=None):
    """Run shell command and handle errors"""
    try:
        result = subprocess.run(command, shell=True, cwd=cwd, check=True, 
                              capture_output=True, text=True)
        print(f"✓ {command}")
        return result.stdout
    except subprocess.CalledProcessError as e:
        print(f"✗ {command}")
        print(f"Error: {e.stderr}")
        return None

def setup_backend():
    """Setup Python backend"""
    print("\n🔧 Setting up Backend...")
    
    # Create virtual environment
    if not os.path.exists("backend/venv"):
        run_command("python -m venv venv", cwd="backend")
    
    # Install requirements
    if os.name == 'nt':  # Windows
        pip_cmd = "venv\\Scripts\\pip install -r requirements.txt"
    else:  # Unix/Linux/Mac
        pip_cmd = "venv/bin/pip install -r requirements.txt"
    
    run_command(pip_cmd, cwd="backend")

def setup_frontend():
    """Setup React frontend"""
    print("\n🔧 Setting up Frontend...")
    
    # Install npm dependencies
    run_command("npm install", cwd="frontend")

def train_models():
    """Train ML models"""
    print("\n🤖 Training ML Models...")
    
    # Train crop recommendation model
    if os.name == 'nt':  # Windows
        python_cmd = "venv\\Scripts\\python"
    else:  # Unix/Linux/Mac
        python_cmd = "venv/bin/python"
    
    run_command(f"{python_cmd} ../ml-models/crop_recommendation.py", cwd="backend")
    run_command(f"{python_cmd} ../ml-models/disease_detection.py", cwd="backend")

def main():
    """Main setup function"""
    print("🌾 AgriAdvisor Setup Script")
    print("=" * 40)
    
    # Check if we're in the right directory
    if not os.path.exists("README.md"):
        print("❌ Please run this script from the project root directory")
        sys.exit(1)
    
    # Setup components
    setup_backend()
    setup_frontend()
    train_models()
    
    print("\n✅ Setup Complete!")
    print("\n🚀 To start the application:")
    print("Backend: cd backend && uvicorn main:app --reload")
    print("Frontend: cd frontend && npm start")

if __name__ == "__main__":
    main()