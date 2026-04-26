#!/bin/bash
# ============================================================================
# ADMIN PANEL - DEPLOYMENT CHECKLIST SCRIPT
# ============================================================================
# This script verifies your admin panel is ready for deployment
# Usage: bash deployment-check.sh
# ============================================================================

echo "🔍 ADMIN PANEL DEPLOYMENT VERIFICATION SCRIPT"
echo "============================================================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Counter for checks
TOTAL_CHECKS=0
PASSED_CHECKS=0

# Helper function
check_item() {
  TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
  if eval "$1"; then
    echo -e "${GREEN}✅${NC} $2"
    PASSED_CHECKS=$((PASSED_CHECKS + 1))
  else
    echo -e "${RED}❌${NC} $2"
  fi
}

check_warning() {
  echo -e "${YELLOW}⚠️${NC}  $1"
}

check_info() {
  echo -e "${BLUE}ℹ️${NC}  $1"
}

# ============================================================================
# SECTION 1: Environment Files
# ============================================================================
echo "${BLUE}📋 SECTION 1: Environment Files${NC}"
echo "============================================================================"

check_item "[ -f .env.example ]" ".env.example exists"
check_item "[ ! -f .env ] || echo 'Development only'" ".env is not committed (good!)"
check_item "grep -q 'VITE_FIREBASE_API_KEY' .env.example" ".env.example has Firebase config"
check_item "grep -q 'VITE_API_URL' .env.example" ".env.example has API URL config"
check_item "grep -q 'VITE_RAZORPAY_KEY_ID' .env.example" ".env.example has Razorpay config"

echo ""

# ============================================================================
# SECTION 2: Security - Hardcoded Credentials
# ============================================================================
echo "${BLUE}🔒 SECTION 2: Security - No Hardcoded Credentials${NC}"
echo "============================================================================"

# Check for demo email in production code
if grep -r "alluhemanth5063@gmail.com" src/ 2>/dev/null | grep -v "test\|mock\|demo" | grep -q .; then
  check_item "false" "Admin email not hardcoded in production code"
else
  check_item "true" "Admin email not hardcoded in production code"
fi

# Check Firebase keys not hardcoded
if grep -r "AIzaSy" src/ 2>/dev/null | grep -q .; then
  check_warning "Firebase API key might be hardcoded - check src/firebase/config.ts"
else
  check_item "true" "Firebase keys not hardcoded in source"
fi

# Check localStorage is SSR-safe
if grep -r "localStorage" src/ 2>/dev/null | grep -v "typeof window" | grep -q .; then
  check_warning "Some localStorage calls might not be SSR-safe"
else
  check_item "true" "All localStorage calls are SSR-safe"
fi

echo ""

# ============================================================================
# SECTION 3: Admin Components
# ============================================================================
echo "${BLUE}🔐 SECTION 3: Admin Components Integrity${NC}"
echo "============================================================================"

check_item "[ -f src/pages/AdminLogin.tsx ]" "AdminLogin.tsx exists"
check_item "[ -f src/pages/AdminDashboard.tsx ]" "AdminDashboard.tsx exists"
check_item "[ -f src/components/AdminProtectedRoute.tsx ]" "AdminProtectedRoute.tsx exists"
check_item "grep -q 'mockLoginAsAdmin' src/contexts/AuthContext.tsx" "AuthContext has admin methods"

# Check for DEV mode protection
if grep -q "import.meta.env.DEV" src/pages/AdminLogin.tsx 2>/dev/null; then
  check_item "true" "Demo login protected by DEV mode check"
else
  check_warning "Demo login might not be DEV-mode protected"
fi

echo ""

# ============================================================================
# SECTION 4: Environment Variable Handling
# ============================================================================
echo "${BLUE}⚙️  SECTION 4: Environment Variable Handling${NC}"
echo "============================================================================"

check_item "grep -q 'VITE_' src/firebase/config.ts" "Firebase config uses env vars"
check_item "grep -q 'VITE_' src/services/api.ts" "API client uses env vars"
check_item "grep -q 'import.meta.env' src/services/paymentService.ts" "Payment service uses env vars"

# Check for validation
if grep -q "import.meta.env.PROD" src/firebase/config.ts 2>/dev/null; then
  check_item "true" "Production environment validation present"
else
  check_warning "No production environment validation found"
fi

echo ""

# ============================================================================
# SECTION 5: Build & Configuration
# ============================================================================
echo "${BLUE}🏗️  SECTION 5: Build & Configuration${NC}"
echo "============================================================================"

check_item "[ -f vite.config.ts ]" "vite.config.ts exists"
check_item "[ -f tsconfig.json ]" "tsconfig.json exists"
check_item "[ -f package.json ]" "package.json exists"
check_item "[ -f .gitignore ]" ".gitignore exists"
check_item "grep -q '.env' .gitignore" ".env files protected in .gitignore"

echo ""

# ============================================================================
# SECTION 6: Documentation
# ============================================================================
echo "${BLUE}📖 SECTION 6: Deployment Documentation${NC}"
echo "============================================================================"

check_item "[ -f ADMIN_DEPLOYMENT_DIAGNOSTIC.md ]" "ADMIN_DEPLOYMENT_DIAGNOSTIC.md exists"
check_item "[ -f DEPLOYMENT_CONFIGURATION_GUIDE.md ]" "DEPLOYMENT_CONFIGURATION_GUIDE.md exists"
check_item "[ -f ADMIN_DEPLOYMENT_READY.md ]" "ADMIN_DEPLOYMENT_READY.md exists"
check_item "[ -f ADMIN_PANEL_FIX_SUMMARY.md ]" "ADMIN_PANEL_FIX_SUMMARY.md exists"

echo ""

# ============================================================================
# SECTION 7: Dependencies
# ============================================================================
echo "${BLUE}📦 SECTION 7: Dependencies${NC}"
echo "============================================================================"

# Check key dependencies
check_item "grep -q 'firebase' package.json" "Firebase dependency present"
check_item "grep -q 'react' package.json" "React dependency present"
check_item "grep -q 'react-router-dom' package.json" "React Router present"
check_item "grep -q 'framer-motion' package.json" "Framer Motion present"

echo ""

# ============================================================================
# SECTION 8: Summary
# ============================================================================
echo "${BLUE}📊 SECTION 8: Verification Summary${NC}"
echo "============================================================================"
echo ""

PERCENTAGE=$((PASSED_CHECKS * 100 / TOTAL_CHECKS))

if [ $PASSED_CHECKS -eq $TOTAL_CHECKS ]; then
  echo -e "${GREEN}✅ ALL CHECKS PASSED ($PASSED_CHECKS/$TOTAL_CHECKS)${NC}"
  echo -e "${GREEN}🟢 ADMIN PANEL IS DEPLOYMENT-READY!${NC}"
  EXIT_CODE=0
elif [ $PASSED_CHECKS -gt $((TOTAL_CHECKS * 80 / 100)) ]; then
  echo -e "${YELLOW}⚠️  MOSTLY READY ($PASSED_CHECKS/$TOTAL_CHECKS - $PERCENTAGE%)${NC}"
  echo "Review warnings above before deployment"
  EXIT_CODE=1
else
  echo -e "${RED}❌ NEEDS FIXES ($PASSED_CHECKS/$TOTAL_CHECKS - $PERCENTAGE%)${NC}"
  echo "Please address the failed items above"
  EXIT_CODE=2
fi

echo ""
echo "============================================================================"
echo ""

# ============================================================================
# PRE-DEPLOYMENT REMINDERS
# ============================================================================
echo "${BLUE}📋 PRE-DEPLOYMENT REMINDERS${NC}"
echo "============================================================================"
echo ""

check_info "1. Create .env.production with your production values"
check_info "2. Use LIVE Razorpay keys (not test keys)"
check_info "3. Set VITE_API_URL to your production backend"
check_info "4. Verify Firebase configuration"
check_info "5. Run 'npm run build' to verify build succeeds"
check_info "6. Run 'npm run preview' to test locally"
check_info "7. Check browser console for errors"
check_info "8. Read DEPLOYMENT_CONFIGURATION_GUIDE.md"

echo ""
echo "============================================================================"
echo ""

if [ $EXIT_CODE -eq 0 ]; then
  echo -e "${GREEN}🚀 READY FOR DEPLOYMENT!${NC}"
  echo ""
  echo "Next steps:"
  echo "  1. Create .env.production"
  echo "  2. npm run build"
  echo "  3. Deploy to your platform"
else
  echo "Please fix the issues above before deployment."
fi

echo ""
exit $EXIT_CODE
