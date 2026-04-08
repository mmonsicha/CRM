import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  AppShellProvider,
  AreaChart,
  Avatar,
  Badge,
  BarChart,
  Breadcrumb,
  Card,
  CardBody,
  CardHeader,
  DonutChart,
  DSButton,
  EmptyState,
  FeaturePageScaffold,
  FilterBar,
  PageHeader,
  ScaffoldKPIRow,
  Sidebar,
  SkeletonCard,
  SkeletonTable,
  StatCard,
  ToastContainer,
  TopNavbar,
  useBreadcrumbs,
  toast,
  AdvancedDataTable,
} from "@uxuissk/design-system";
import { Plus, RefreshCcw, Users } from "lucide-react";
import {
  channelSeries,
  dashboardBreadcrumbs,
  dashboardStats,
  growthSeries,
  memberBreadcrumbs,
  memberFilterConfig,
  memberInsights,
  memberListStats,
  members,
  memberStatusTone,
  memberTierTone,
  quickActions,
  RouteKey,
  segmentData,
  sidebarGroups,
  userProfile,
} from "./data";

type FilterValue = {
  search: string;
  filters: {
    status: string;
    tier: string;
    channel: string;
  };
};

const productConfig: any = {
  name: "Sellsuki CRM",
  logo: "/sellsuki-mark.svg",
};

const navResolver = async () => sidebarGroups;

export default function App() {
  const [route, setRoute] = useState<RouteKey>(() => getRouteFromHash());
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRouteFromHash());
    };

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const breadcrumbs = route === "dashboard" ? dashboardBreadcrumbs : memberBreadcrumbs;

  return (
    <AppShellProvider
      user={userProfile as any}
      product={productConfig}
      navResolver={navResolver as any}
      defaultSidebarOpen
    >
      <div className="crm-shell">
        <TopNavbar
          brand={{ name: "Sellsuki", logo: "/sellsuki-mark.svg" }}
          breadcrumbs={breadcrumbs}
          title={route === "dashboard" ? "CRM Dashboard" : "Member List"}
          showSearch
          user={userProfile}
          notificationCount={5}
          onNotificationClick={() => toast.info("Notifications panel is ready for integration.")}
          onSidebarToggle={() => setSidebarCollapsed((current) => !current)}
        />

        <div className="crm-shell__body">
          <div className="crm-shell__sidebar">
            <Sidebar
              brand={{ name: "Sellsuki", logo: "/sellsuki-mark.svg" }}
              groups={sidebarGroups as any}
              activeItem={route}
              collapsed={sidebarCollapsed}
              onCollapsedChange={setSidebarCollapsed}
              showCollapseToggle={false}
              onNavigate={(item: any) => {
                if (item?.id === "dashboard" || item?.id === "members") {
                  window.location.hash = item.id;
                }
              }}
            />
          </div>

          <main className="crm-shell__content">
            {route === "dashboard" ? (
              <DashboardPage onNavigate={setRoute} />
            ) : (
              <MemberListPage onNavigate={setRoute} />
            )}
          </main>
        </div>

        <ToastContainer />
      </div>
    </AppShellProvider>
  );
}

function DashboardPage({ onNavigate }: { onNavigate: (route: RouteKey) => void }) {
  useBreadcrumbs(dashboardBreadcrumbs as any);

  const [loading, setLoading] = useState(true);
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 700);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      {showError ? (
        <div className="crm-alert-space">
          <Alert
            variant="warning"
            title="Data source is currently mocked"
            dismissible
            onDismiss={() => setShowError(false)}
          >
            หน้า dashboard ใช้ mock data เพื่อจัดวาง CRM shell และ DS component ให้ครบ พร้อมต่อ API จริงได้ทันที
          </Alert>
        </div>
      ) : null}

      <FeaturePageScaffold
        layout="dashboard"
        header={
          <PageHeader
            title="CRM Dashboard"
            subtitle="ภาพรวมสมาชิก, acquisition channel และสัญญาณ retention ในมุมมองเดียว"
            breadcrumb={<Breadcrumb items={dashboardBreadcrumbs as any} />}
            actions={
              <div style={{ display: "flex", gap: 12 }}>
                <DSButton variant="outline" onClick={() => setShowError(true)}>
                  Highlight data note
                </DSButton>
                <DSButton
                  leftIcon={<Users size={16} />}
                  onClick={() => {
                    window.location.hash = "members";
                    onNavigate("members");
                  }}
                >
                  Open member list
                </DSButton>
              </div>
            }
          />
        }
        stats={
          <ScaffoldKPIRow>
            {dashboardStats.map((item) => (
              <StatCard
                key={item.title}
                title={item.title}
                value={item.value}
                trend={item.trend}
                trendLabel={item.trendLabel}
              />
            ))}
          </ScaffoldKPIRow>
        }
        charts={
          loading ? (
            <div className="crm-grid">
              <SkeletonCard />
              <div className="crm-grid--stack">
                <SkeletonCard />
                <SkeletonCard />
              </div>
            </div>
          ) : (
            <div className="crm-grid">
              <Card>
                <CardHeader>
                  <div>
                    <strong>Member Growth</strong>
                    <div className="crm-table-avatar__secondary">จำนวนสมาชิกใหม่ต่อเดือน</div>
                  </div>
                  <Badge variant="success">Healthy</Badge>
                </CardHeader>
                <CardBody>
                  <AreaChart series={growthSeries as any} fillOpacity={0.2} smooth />
                </CardBody>
              </Card>

              <div className="crm-grid--stack">
                <Card>
                  <CardHeader>
                    <strong>Segment Mix</strong>
                  </CardHeader>
                  <CardBody>
                    <DonutChart
                      data={segmentData}
                      centerLabel="Members"
                      centerValue="10.3K"
                    />
                  </CardBody>
                </Card>

                <Card>
                  <CardHeader>
                    <strong>Acquisition Channel</strong>
                  </CardHeader>
                  <CardBody>
                    <BarChart series={channelSeries as any} />
                  </CardBody>
                </Card>
              </div>
            </div>
          )
        }
        content={
          loading ? (
            <div className="crm-grid">
              <SkeletonCard />
              <SkeletonCard />
            </div>
          ) : (
            <div className="crm-grid">
              <Card>
                <CardHeader>
                  <strong>CRM Insights</strong>
                </CardHeader>
                <CardBody>
                  <div className="crm-insight-list">
                    {memberInsights.map((insight) => (
                      <div className="crm-insight-row" key={insight.title}>
                        <div className="crm-insight-row__meta">
                          <Avatar name={insight.title} size="md" />
                          <div>
                            <div className="crm-table-avatar__name">{insight.title}</div>
                            <div className="crm-table-avatar__secondary">{insight.subtitle}</div>
                          </div>
                        </div>
                        <Badge variant="outline">{insight.value}</Badge>
                      </div>
                    ))}
                  </div>
                </CardBody>
              </Card>

              <Card>
                <CardHeader>
                  <strong>Quick Actions</strong>
                </CardHeader>
                <CardBody>
                  <div className="crm-insight-list">
                    {quickActions.map((action) => (
                      <div className="crm-insight-row" key={action.title}>
                        <div className="crm-insight-row__meta">
                          <Avatar name={action.title} size="md" />
                          <div>
                            <div className="crm-table-avatar__name">{action.title}</div>
                            <div className="crm-table-avatar__secondary">{action.description}</div>
                          </div>
                        </div>
                        <DSButton
                          variant="secondary"
                          onClick={() => toast.success(`${action.title} is ready for backend integration.`)}
                        >
                          Use
                        </DSButton>
                      </div>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </div>
          )
        }
      />
    </>
  );
}

function MemberListPage({ onNavigate }: { onNavigate: (route: RouteKey) => void }) {
  useBreadcrumbs(memberBreadcrumbs as any);

  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<FilterValue>({
    search: "",
    filters: {
      status: "all",
      tier: "all",
      channel: "all",
    },
  });

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 900);
    return () => window.clearTimeout(timer);
  }, []);

  const filteredMembers = useMemo(() => {
    return members.filter((member) => {
      const keyword = filters.search.trim().toLowerCase();
      const matchKeyword =
        keyword.length === 0 ||
        member.name.toLowerCase().includes(keyword) ||
        member.email.toLowerCase().includes(keyword) ||
        member.id.toLowerCase().includes(keyword);
      const matchStatus =
        !filters.filters.status ||
        filters.filters.status === "all" ||
        member.status === filters.filters.status;
      const matchTier =
        !filters.filters.tier || filters.filters.tier === "all" || member.tier === filters.filters.tier;
      const matchChannel =
        !filters.filters.channel ||
        filters.filters.channel === "all" ||
        member.channel === filters.filters.channel;

      return matchKeyword && matchStatus && matchTier && matchChannel;
    });
  }, [filters]);

  const columns = [
    {
      key: "member",
      header: "Member",
      sortable: true,
      render: (_: unknown, row: any) => (
        <div className="crm-table-avatar">
          <Avatar name={row.name} size="md" status={row.status === "Active" ? "online" : "away"} />
          <div className="crm-table-avatar__meta">
            <div className="crm-table-avatar__name">{row.name}</div>
            <div className="crm-table-avatar__secondary">{row.email}</div>
          </div>
        </div>
      ),
    },
    {
      key: "id",
      header: "Member ID",
      sortable: true,
    },
    {
      key: "tier",
      header: "Tier",
      render: (value: any) => <Badge variant={memberTierTone[value as keyof typeof memberTierTone]}>{value}</Badge>,
    },
    {
      key: "status",
      header: "Status",
      render: (value: any) => (
        <Badge variant={memberStatusTone[value as keyof typeof memberStatusTone]} dot>
          {value}
        </Badge>
      ),
    },
    {
      key: "channel",
      header: "Channel",
    },
    {
      key: "lastPurchase",
      header: "Last Purchase",
      sortable: true,
    },
    {
      key: "lifetimeValue",
      header: "Lifetime Value",
      sortable: true,
    },
    {
      key: "points",
      header: "Points",
      sortable: true,
    },
  ];

  const hasFilters =
    filters.search.trim().length > 0 ||
    filters.filters.status !== "all" ||
    filters.filters.tier !== "all" ||
    filters.filters.channel !== "all";

  return (
    <FeaturePageScaffold
      layout="list"
      header={
        <PageHeader
          title="Member List"
          subtitle="ศูนย์กลางจัดการสมาชิก CRM พร้อมดูสถานะ, tier และมูลค่าตลอดอายุสมาชิก"
          breadcrumb={<Breadcrumb items={memberBreadcrumbs as any} />}
          actions={
            <div style={{ display: "flex", gap: 12 }}>
              <DSButton variant="outline" leftIcon={<RefreshCcw size={16} />} onClick={() => setFilters({
                search: "",
                filters: {
                  status: "all",
                  tier: "all",
                  channel: "all",
                },
              })}>
                Reset filters
              </DSButton>
              <DSButton
                leftIcon={<Plus size={16} />}
                onClick={() => toast.success("Member creation flow can be connected next.")}
              >
                Add member
              </DSButton>
            </div>
          }
        />
      }
      stats={
        <div className="crm-members-summary">
          {memberListStats.map((item) => (
            <StatCard
              key={item.title}
              title={item.title}
              value={item.value}
              trend={item.trend}
              trendLabel={item.trendLabel}
            />
          ))}
        </div>
      }
      filters={
        <FilterBar
          searchPlaceholder="ค้นหาจากชื่อ, email หรือ member id"
          filters={memberFilterConfig as any}
          value={filters as any}
          onFilterChange={(nextValues: any) => setFilters(nextValues)}
        />
      }
      content={
        loading ? (
          <SkeletonTable />
        ) : filteredMembers.length === 0 ? (
          <EmptyState
            icon={<Users size={40} />}
            title={hasFilters ? "ไม่พบสมาชิกตามเงื่อนไขที่เลือก" : "ยังไม่มีข้อมูลสมาชิก"}
            description={
              hasFilters
                ? "ลองล้าง filter บางตัวเพื่อดูรายชื่อสมาชิกเพิ่มเติม"
                : "เมื่อเริ่มเก็บสมาชิก รายชื่อจะแสดงในตารางนี้ทันที"
            }
            action={
              hasFilters
                ? {
                    label: "Clear filters",
                    onClick: () =>
                      setFilters({
                        search: "",
                        filters: {
                          status: "all",
                          tier: "all",
                          channel: "all",
                        },
                      }),
                  }
                : {
                    label: "Import members",
                    onClick: () => toast.info("Import flow can be added next."),
                  }
            }
          />
        ) : (
          <AdvancedDataTable
            rowKey="id"
            columns={columns as any}
            data={filteredMembers as any}
            pagination={{ page: 1, pageSize: 8, totalCount: filteredMembers.length }}
            sortBy="id"
            sortOrder="asc"
            onPageChange={() => undefined}
            onSortChange={() => undefined}
            showColumnToggle
          />
        )
      }
    />
  );
}

function getRouteFromHash(): RouteKey {
  const hash = window.location.hash.replace("#", "");
  return hash === "members" ? "members" : "dashboard";
}
