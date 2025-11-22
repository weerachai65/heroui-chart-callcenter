'use client';

import React, { useMemo } from 'react';
import PageHeader from '@/components/shared/layout/PageHeader';
import StatusCard from '@/components/shared/cards/StatusCard';
import { useCallCenterData } from '@/lib/hooks/useCallCenterData';
import { useComplaintsData } from '@/lib/hooks/useComplaintsData';
import { useComplimentData } from '@/lib/hooks/useComplimentData';
import { useLineData } from '@/lib/hooks/useLineData';
import { useFacebookData } from '@/lib/hooks/useFacebookData';
import CallCenterChart from '@/components/features/call-center-overview/CallCenterChart';
import ComplaintsChart from '@/components/features/complaints/ComplaintsChart';
import { ComplimentCategoriesChart } from '@/components/features/compliment/ComplimentCategoriesChart';
import { Icon } from '@iconify/react/dist/offline';
import callIcon from '@iconify/icons-solar/phone-calling-linear';
import complaintIcon from '@iconify/icons-solar/danger-circle-linear';
import heartIcon from '@iconify/icons-solar/heart-linear';
import chatIcon from '@iconify/icons-solar/chat-round-dots-linear';

export default function UnifiedDashboard() {
  const { stats: callStats } = useCallCenterData();
  const { stats: complaintStats } = useComplaintsData();
  const { data: complimentData } = useComplimentData();
  const { stats: lineStats } = useLineData();
  const { stats: fbStats } = useFacebookData();

  const totalCompliments = useMemo(() => {
    return complimentData.reduce((sum, item) => sum + item.value, 0);
  }, [complimentData]);

  const totalMessages = (lineStats?.totalInMessages || 0) + (fbStats?.totalNewCustomers || 0); // Using new customers as proxy for FB activity if msg count not available directly

  return (
    <section className="space-y-6">
      <PageHeader
        title="Command Center"
        subtitle="ภาพรวมสถานการณ์และประสิทธิภาพการให้บริการทั้งหมด"
      />

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatusCard
          title="Total Calls"
          value={callStats.totalCalls}
          change={8.5}
          isPositive={true}
          icon={<Icon icon={callIcon} width={24} height={24} />}
        />
        <StatusCard
          title="Total Complaints"
          value={complaintStats.totalComplaints}
          change={-2.1}
          isPositive={false}
          icon={<Icon icon={complaintIcon} width={24} height={24} />}
        />
        <StatusCard
          title="Total Compliments"
          value={totalCompliments}
          change={12.5}
          isPositive={true}
          icon={<Icon icon={heartIcon} width={24} height={24} />}
        />
        <StatusCard
          title="Total Messages"
          value={totalMessages}
          change={5.4}
          isPositive={true}
          icon={<Icon icon={chatIcon} width={24} height={24} />}
        />
      </div>

      {/* Main Charts Area */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Call Center Chart (Primary) */}
        <div className="rounded-xl border border-default-200 bg-content1 p-6 shadow-sm lg:col-span-2">
          <h3 className="mb-4 text-lg font-semibold">Call Volume Trends</h3>
          <CallCenterChart />
        </div>

        {/* Complaints Chart */}
        <div className="rounded-xl border border-default-200 bg-content1 p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold">Complaints by Category</h3>
          <ComplaintsChart />
        </div>

        {/* Compliments Chart */}
        <div className="rounded-xl border border-default-200 bg-content1 p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold">Compliment Categories</h3>
          <ComplimentCategoriesChart />
        </div>
      </div>
    </section>
  );
}
