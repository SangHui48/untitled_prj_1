# Site Staff Connect

현장 인력 관리 시스템 - 작업자, 현장, 출퇴근을 통합 관리하는 웹 애플리케이션입니다.

## 📋 프로젝트 개요

Site Staff Connect는 건설 현장이나 일용직 인력이 필요한 현장에서 작업자와 현장을 효율적으로 관리할 수 있는 시스템입니다. 작업자 등록 및 관리, 현장 정보 관리, 출퇴근 기록 등 핵심 기능을 제공합니다.

### 주요 기능

- **작업자 관리**: 작업자 등록, 조회, 수정, 상세 정보 확인
- **현장 관리**: 현장 등록, 현장별 정보 관리, 운영 현황 확인
- **출퇴근 관리**: 작업자의 출퇴근 기록 관리 및 현황 확인
- **대시보드**: 전체 현황을 한눈에 볼 수 있는 통계 대시보드

### 기술 스택

- **Frontend Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **UI Library**: shadcn/ui (Radix UI 기반)
- **Styling**: Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Real-time)
- **State Management**: TanStack Query (React Query)
- **Routing**: React Router DOM
- **Form Management**: React Hook Form + Zod

## 🚀 프로젝트 세팅 방법

### 필수 요구사항

- Node.js 18 이상
- npm 또는 yarn 또는 bun
- Supabase 계정 및 프로젝트

### 설치 및 실행

1. **저장소 클론**

```bash
git clone <repository-url>
cd site-staff-connect
```

2. **의존성 설치**

```bash
npm install
# 또는
yarn install
# 또는
bun install
```

3. **환경 변수 설정**

프로젝트 루트에 `.env` 파일을 생성하고 다음 환경 변수를 설정하세요:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
```

Supabase 프로젝트의 URL과 Anon Key는 Supabase 대시보드의 Settings > API에서 확인할 수 있습니다.

4. **Supabase 데이터베이스 설정**

프로젝트에는 Supabase 마이그레이션 파일이 포함되어 있습니다. Supabase CLI를 사용하여 마이그레이션을 실행하거나, Supabase 대시보드에서 직접 SQL을 실행할 수 있습니다.

```bash
# Supabase CLI가 설치되어 있다면
supabase db push
```

또는 `supabase/migrations/` 폴더의 SQL 파일을 Supabase 대시보드의 SQL Editor에서 실행하세요.

5. **개발 서버 실행**

```bash
npm run dev
# 또는
yarn dev
# 또는
bun dev
```

개발 서버가 실행되면 브라우저에서 `http://localhost:8080`으로 접속할 수 있습니다.

## 📜 사용 가능한 스크립트

- `npm run dev`: 개발 서버 실행 (포트 8080)
- `npm run build`: 프로덕션 빌드
- `npm run build:dev`: 개발 모드 빌드
- `npm run preview`: 빌드된 앱 미리보기
- `npm run lint`: ESLint를 사용한 코드 검사

## 📁 프로젝트 구조

```
site-staff-connect/
├── src/
│   ├── components/          # 재사용 가능한 컴포넌트
│   │   ├── common/          # 공통 컴포넌트 (LoadingSpinner, StatCard 등)
│   │   ├── layout/          # 레이아웃 컴포넌트 (AppLayout, BottomNav 등)
│   │   └── ui/              # shadcn/ui 컴포넌트
│   ├── hooks/               # 커스텀 훅 (useWorkers, useSites, useAttendance 등)
│   ├── integrations/        # 외부 서비스 통합
│   │   └── supabase/        # Supabase 클라이언트 설정
│   ├── pages/               # 페이지 컴포넌트
│   │   ├── attendance/      # 출퇴근 관리 페이지
│   │   ├── sites/           # 현장 관리 페이지
│   │   └── workers/         # 작업자 관리 페이지
│   ├── types/               # TypeScript 타입 정의
│   ├── lib/                 # 유틸리티 함수
│   ├── App.tsx              # 메인 앱 컴포넌트
│   └── main.tsx             # 앱 진입점
├── supabase/
│   └── migrations/          # 데이터베이스 마이그레이션 파일
├── public/                  # 정적 파일
└── package.json
```

## 🔧 개발 가이드

### 컴포넌트 추가

shadcn/ui 컴포넌트를 추가하려면:

```bash
npx shadcn-ui@latest add [component-name]
```

### Supabase 타입 생성

Supabase 데이터베이스 스키마가 변경되면 타입을 재생성해야 합니다:

```bash
npx supabase gen types typescript --project-id your-project-id > src/integrations/supabase/types.ts
```

## 📝 라이선스

이 프로젝트는 개인 사용 목적으로 제작되었습니다.
