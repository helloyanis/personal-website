"use client"
import "@/app/i18n"; // Ensure i18n is initialized
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import { Alert, Skeleton, Button } from '@mui/material';

export default function AvbBanner() {
  const { t, i18n, ready } = useTranslation("nav");

  return (
    <>
      <Alert severity="info"
        action={
    <Button color="inherit" size="small" href="https://github.com/helloyanis/age-verification-bypass?utm_source=personal_website">
      {ready ? (
                t("avbBannerButton")
              ) : (
                <Skeleton width={100} height={45} />
              )}
    </Button>
  }>{ready ? (
                t("avbBannerText")
              ) : (
                <Skeleton width={500} height={45} />
              )}
              
        </Alert>
    </>
  );
}