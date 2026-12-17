// Generated from the API contracts. Do not edit.
export const routes = [
  {
    "path": "/Staff/discord-role-configuration",
    "method": "GET",
    "responses": {
      "200": "contract0"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Team",
    "method": "GET",
    "responses": {
      "200": "contract1"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Team",
    "method": "POST",
    "responses": {
      "201": "contract1"
    },
    "request": "contract3",
    "requestRequired": true
  },
  {
    "path": "/Team/active",
    "method": "GET",
    "responses": {
      "200": "contract4"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Team/dispatch",
    "method": "POST",
    "responses": {
      "201": "contract1"
    },
    "request": "contract5",
    "requestRequired": true
  },
  {
    "path": "/Team/join/request",
    "method": "POST",
    "responses": {
      "200": "contract1"
    },
    "request": "contract6",
    "requestRequired": true
  },
  {
    "path": "/Team/join/withdraw",
    "method": "POST",
    "responses": {
      "200": null
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Team/join/accept",
    "method": "POST",
    "responses": {
      "200": "contract1"
    },
    "request": "contract7",
    "requestRequired": true
  },
  {
    "path": "/Team/join/deny",
    "method": "POST",
    "responses": {
      "200": null
    },
    "request": "contract8",
    "requestRequired": true
  },
  {
    "path": "/Team/dispatch/join/accept",
    "method": "POST",
    "responses": {
      "200": "contract1"
    },
    "request": "contract9",
    "requestRequired": true
  },
  {
    "path": "/Team/dispatch/join/deny",
    "method": "POST",
    "responses": {
      "200": "contract1"
    },
    "request": "contract10",
    "requestRequired": true
  },
  {
    "path": "/Team/add",
    "method": "POST",
    "responses": {
      "200": "contract1"
    },
    "request": "contract11",
    "requestRequired": true
  },
  {
    "path": "/Team/dispatch/add",
    "method": "POST",
    "responses": {
      "200": "contract1"
    },
    "request": "contract12",
    "requestRequired": true
  },
  {
    "path": "/Team/leave",
    "method": "POST",
    "responses": {
      "200": null
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Team/dispatch/order",
    "method": "POST",
    "responses": {
      "200": null
    },
    "request": "contract13",
    "requestRequired": true
  },
  {
    "path": "/Team/dispatch/split",
    "method": "POST",
    "responses": {
      "200": "contract14"
    },
    "request": "contract15",
    "requestRequired": true
  },
  {
    "path": "/Stats/monthly",
    "method": "GET",
    "responses": {
      "200": "contract17"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Stats/monthly/leaders",
    "method": "GET",
    "responses": {
      "200": "contract18"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Stats/monthly/top",
    "method": "GET",
    "responses": {
      "200": "contract17"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Stats/teammates",
    "method": "GET",
    "responses": {
      "200": "contract19"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Staff",
    "method": "GET",
    "responses": {
      "200": "contract20"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Staff/history",
    "method": "GET",
    "responses": {
      "200": "contract21"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Staff/recruit",
    "method": "POST",
    "responses": {
      "201": "contract20"
    },
    "request": "contract22",
    "requestRequired": true
  },
  {
    "path": "/Staff/reinstate",
    "method": "POST",
    "responses": {
      "200": "contract20"
    },
    "request": "contract23",
    "requestRequired": true
  },
  {
    "path": "/Staff/profile/pronouns",
    "method": "POST",
    "responses": {
      "200": "contract20"
    },
    "request": "contract24",
    "requestRequired": true
  },
  {
    "path": "/Staff/activeClass",
    "method": "POST",
    "responses": {
      "200": null
    },
    "request": "contract25",
    "requestRequired": true
  },
  {
    "path": "/Staff/settings/staffPortal",
    "method": "PUT",
    "responses": {
      "200": "contract20"
    },
    "request": "contract26",
    "requestRequired": true
  },
  {
    "path": "/Staff/meta/medals",
    "method": "GET",
    "responses": {
      "200": "contract34"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Code/redeemed",
    "method": "GET",
    "responses": {
      "200": "contract35"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Code/bulk",
    "method": "POST",
    "responses": {
      "200": "contract36"
    },
    "request": "contract37",
    "requestRequired": true
  },
  {
    "path": "/OrgSettings/public",
    "method": "GET",
    "responses": {
      "200": "contract38"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/OrgSettings/staff",
    "method": "GET",
    "responses": {
      "200": "contract39"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/OrgSettings/public/status",
    "method": "PUT",
    "responses": {
      "200": "contract40"
    },
    "request": "contract41",
    "requestRequired": true
  },
  {
    "path": "/OrgSettings/public/emergenciesEnabled",
    "method": "PUT",
    "responses": {
      "200": "contract40"
    },
    "request": "contract42",
    "requestRequired": true
  },
  {
    "path": "/OrgSettings/public/anonymousAlertsEnabled",
    "method": "PUT",
    "responses": {
      "200": "contract40"
    },
    "request": "contract43",
    "requestRequired": true
  },
  {
    "path": "/OrgSettings/public/motd",
    "method": "PUT",
    "responses": {
      "200": "contract40"
    },
    "request": "contract44",
    "requestRequired": true
  },
  {
    "path": "/OrgSettings/public/locations",
    "method": "PUT",
    "responses": {
      "200": "contract40"
    },
    "request": "contract45",
    "requestRequired": true
  },
  {
    "path": "/OrgSettings/public/locationTypes",
    "method": "PUT",
    "responses": {
      "200": "contract40"
    },
    "request": "contract46",
    "requestRequired": true
  },
  {
    "path": "/OrgSettings/public/registrationEnabled",
    "method": "PUT",
    "responses": {
      "200": "contract40"
    },
    "request": "contract47",
    "requestRequired": true
  },
  {
    "path": "/OrgSettings/staff/motd",
    "method": "PUT",
    "responses": {
      "200": "contract40"
    },
    "request": "contract44",
    "requestRequired": true
  },
  {
    "path": "/OrgSettings/staff/beaconsEnabled",
    "method": "PUT",
    "responses": {
      "200": "contract40"
    },
    "request": "contract48",
    "requestRequired": true
  },
  {
    "path": "/OrgSettings/staff/certifications/basicCertificationEnabled",
    "method": "PUT",
    "responses": {
      "200": "contract40"
    },
    "request": "contract49",
    "requestRequired": true
  },
  {
    "path": "/OrgSettings/staff/training/registrationCutoffWindow",
    "method": "PUT",
    "responses": {
      "200": "contract40"
    },
    "request": "contract50",
    "requestRequired": true
  },
  {
    "path": "/OrgSettings/staff/team/alertMaxSize",
    "method": "PUT",
    "responses": {
      "200": "contract40"
    },
    "request": "contract51",
    "requestRequired": true
  },
  {
    "path": "/OrgSettings/staff/team/beaconMaxSize",
    "method": "PUT",
    "responses": {
      "200": "contract40"
    },
    "request": "contract52",
    "requestRequired": true
  },
  {
    "path": "/OrgSettings/staff/team/trainingMaxSize",
    "method": "PUT",
    "responses": {
      "200": "contract40"
    },
    "request": "contract53",
    "requestRequired": true
  },
  {
    "path": "/OrgSettings/staff/team/enforceHardCap",
    "method": "PUT",
    "responses": {
      "200": "contract40"
    },
    "request": "contract54",
    "requestRequired": true
  },
  {
    "path": "/OrgSettings/staff/team/enforceTeams",
    "method": "PUT",
    "responses": {
      "200": "contract40"
    },
    "request": "contract55",
    "requestRequired": true
  },
  {
    "path": "/OrgSettings/staff/team/autoOrder",
    "method": "PUT",
    "responses": {
      "200": "contract40"
    },
    "request": "contract56",
    "requestRequired": true
  },
  {
    "path": "/OrgSettings/staff/team/requiredCertifications",
    "method": "PUT",
    "responses": {
      "200": "contract40"
    },
    "request": "contract57",
    "requestRequired": true
  },
  {
    "path": "/OrgSettings/staff/ships",
    "method": "PUT",
    "responses": {
      "200": "contract40"
    },
    "request": "contract58",
    "requestRequired": true
  },
  {
    "path": "/OrgSettings/staff/units",
    "method": "PUT",
    "responses": {
      "200": "contract40"
    },
    "request": "contract59",
    "requestRequired": true
  },
  {
    "path": "/Emergency/bulk",
    "method": "GET",
    "responses": {
      "200": "contract61"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Emergency/active",
    "method": "GET",
    "responses": {
      "200": "contract62"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Emergency/complete",
    "method": "GET",
    "responses": {
      "200": "contract62"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Emergency/client",
    "method": "GET",
    "responses": {
      "200": "contract62"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Emergency/responder",
    "method": "GET",
    "responses": {
      "200": "contract62"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Emergency",
    "method": "POST",
    "responses": {
      "201": "contract60"
    },
    "request": "contract63",
    "requestRequired": true
  },
  {
    "path": "/Emergency/beacon",
    "method": "POST",
    "responses": {
      "201": "contract60"
    },
    "request": "contract64",
    "requestRequired": true
  },
  {
    "path": "/Emergency/evaluation",
    "method": "POST",
    "responses": {
      "201": "contract60"
    },
    "request": "contract63",
    "requestRequired": true
  },
  {
    "path": "/Client",
    "method": "GET",
    "responses": {
      "200": "contract80"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Client",
    "method": "DELETE",
    "responses": {
      "204": null
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Client/blocked",
    "method": "GET",
    "responses": {
      "200": "contract81"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Client/history",
    "method": "GET",
    "responses": {
      "200": "contract82"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Client/link",
    "method": "POST",
    "responses": {
      "200": "contract80"
    },
    "request": "contract83",
    "requestRequired": true
  },
  {
    "path": "/permanent",
    "method": "DELETE",
    "responses": {
      "204": null
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Client/settings/clientPortal",
    "method": "PUT",
    "responses": {
      "200": null
    },
    "request": "contract84",
    "requestRequired": true
  },
  {
    "path": "/ChatMessage",
    "method": "POST",
    "responses": {
      "201": "contract85"
    },
    "request": "contract88",
    "requestRequired": true
  },
  {
    "path": "/Block/user/blocked",
    "method": "GET",
    "responses": {
      "200": "contract81"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Block/user",
    "method": "GET",
    "responses": {
      "200": "contract90"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Block/user",
    "method": "POST",
    "responses": {
      "201": "contract91"
    },
    "request": "contract92",
    "requestRequired": true
  },
  {
    "path": "/Block/org/blocked",
    "method": "GET",
    "responses": {
      "200": "contract81"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Block/org",
    "method": "GET",
    "responses": {
      "200": "contract93"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Block/org",
    "method": "POST",
    "responses": {
      "201": "contract94"
    },
    "request": "contract95",
    "requestRequired": true
  },
  {
    "path": "/Automation/deploy",
    "method": "POST",
    "responses": {
      "204": null
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Auth/cid/signin/start",
    "method": "POST",
    "responses": {
      "200": null
    },
    "request": "contract96",
    "requestRequired": true
  },
  {
    "path": "/Auth/cid/link/start",
    "method": "POST",
    "responses": {
      "200": null
    },
    "request": "contract96",
    "requestRequired": true
  },
  {
    "path": "/Auth/cid/complete",
    "method": "POST",
    "responses": {
      "200": null
    },
    "request": "contract97",
    "requestRequired": true
  },
  {
    "path": "/Auth/signin",
    "method": "GET",
    "responses": {
      "200": "contract98"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Auth/signin/cid",
    "method": "GET",
    "responses": {
      "200": null
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Auth/signOut",
    "method": "POST",
    "responses": {
      "204": null
    },
    "request": "contract99",
    "requestRequired": false
  },
  {
    "path": "/Auth/register",
    "method": "GET",
    "responses": {
      "200": "contract98"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Auth/apiTokens",
    "method": "GET",
    "responses": {
      "200": "contract100"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Auth/apiTokens",
    "method": "POST",
    "responses": {
      "201": "contract101"
    },
    "request": "contract102",
    "requestRequired": true
  },
  {
    "path": "/Auth/exchange",
    "method": "POST",
    "responses": {
      "200": "contract98"
    },
    "request": "contract103",
    "requestRequired": false
  },
  {
    "path": "/Auth/impersonate",
    "method": "POST",
    "responses": {
      "200": "contract98"
    },
    "request": "contract104",
    "requestRequired": true
  },
  {
    "path": "/Auth/permissions",
    "method": "GET",
    "responses": {
      "200": "contract105"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/AuditLog/botInteraction",
    "method": "POST",
    "responses": {
      "201": "contract106"
    },
    "request": "contract107",
    "requestRequired": true
  },
  {
    "path": "/Admin/auth/bypass",
    "method": "POST",
    "responses": {
      "200": null
    },
    "request": "contract108",
    "requestRequired": true
  },
  {
    "path": "/Team/{id}",
    "method": "GET",
    "responses": {
      "200": "contract1"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Team/setLead/{newTeamLeadId}",
    "method": "POST",
    "responses": {
      "200": "contract1"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Team/status/{newStatus}",
    "method": "POST",
    "responses": {
      "200": null
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Team/remove/{targetId}",
    "method": "POST",
    "responses": {
      "200": null
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Team/dispatch/remove/{userId}",
    "method": "POST",
    "responses": {
      "200": null
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Team/{id}/voiceChannel",
    "method": "PATCH",
    "responses": {
      "200": "contract1"
    },
    "request": "contract16",
    "requestRequired": true
  },
  {
    "path": "/Team/dispatch/{id}",
    "method": "DELETE",
    "responses": {
      "204": null
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Staff/discordId/{discordId}",
    "method": "GET",
    "responses": {
      "200": "contract20"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Staff/rsiHandle/{handle}",
    "method": "GET",
    "responses": {
      "200": "contract20"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Staff/{id}",
    "method": "GET",
    "responses": {
      "200": "contract20"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Staff/{id}",
    "method": "DELETE",
    "responses": {
      "204": null
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Staff/{id}/setRank",
    "method": "POST",
    "responses": {
      "200": "contract20"
    },
    "request": "contract27",
    "requestRequired": true
  },
  {
    "path": "/Staff/{id}/department",
    "method": "POST",
    "responses": {
      "200": "contract20"
    },
    "request": "contract28",
    "requestRequired": true
  },
  {
    "path": "/Staff/{id}/certification/add",
    "method": "POST",
    "responses": {
      "200": "contract20"
    },
    "request": "contract29",
    "requestRequired": true
  },
  {
    "path": "/Staff/{id}/certification/remove",
    "method": "POST",
    "responses": {
      "200": "contract20"
    },
    "request": "contract29",
    "requestRequired": true
  },
  {
    "path": "/Staff/{id}/update/rsiHandle",
    "method": "POST",
    "responses": {
      "200": "contract20"
    },
    "request": "contract30",
    "requestRequired": true
  },
  {
    "path": "/Staff/{id}/update/discordId",
    "method": "POST",
    "responses": {
      "200": "contract20"
    },
    "request": "contract31",
    "requestRequired": true
  },
  {
    "path": "/Staff/{id}/suspension/add",
    "method": "POST",
    "responses": {
      "200": "contract32"
    },
    "request": "contract33",
    "requestRequired": true
  },
  {
    "path": "/Staff/{id}/suspension/remove",
    "method": "POST",
    "responses": {
      "200": "contract20"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Code/redeem/{code}",
    "method": "POST",
    "responses": {
      "200": null
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Code/redeemed/{userId}",
    "method": "GET",
    "responses": {
      "200": "contract35"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Emergency/{id}",
    "method": "GET",
    "responses": {
      "200": "contract60"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Emergency/{id}/client",
    "method": "GET",
    "responses": {
      "200": "contract65"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Emergency/{id}/messages",
    "method": "PATCH",
    "responses": {
      "200": "contract60"
    },
    "request": "contract66",
    "requestRequired": true
  },
  {
    "path": "/Emergency/{id}/cancelWithReason",
    "method": "POST",
    "responses": {
      "200": null
    },
    "request": "contract67",
    "requestRequired": true
  },
  {
    "path": "/Emergency/{id}/refuse",
    "method": "POST",
    "responses": {
      "200": null
    },
    "request": "contract68",
    "requestRequired": true
  },
  {
    "path": "/Emergency/{id}/noContact",
    "method": "POST",
    "responses": {
      "200": null
    },
    "request": "contract69",
    "requestRequired": false
  },
  {
    "path": "/Emergency/{id}/setStatus",
    "method": "POST",
    "responses": {
      "200": null
    },
    "request": "contract70",
    "requestRequired": true
  },
  {
    "path": "/Emergency/{id}/complete",
    "method": "POST",
    "responses": {
      "200": null
    },
    "request": "contract70",
    "requestRequired": true
  },
  {
    "path": "/Emergency/{id}/accept",
    "method": "POST",
    "responses": {
      "200": "contract60"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Emergency/{id}/decline",
    "method": "POST",
    "responses": {
      "204": null
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Emergency/{emergencyId}/assignTeam",
    "method": "POST",
    "responses": {
      "200": null
    },
    "request": "contract71",
    "requestRequired": true
  },
  {
    "path": "/Emergency/{id}/rate",
    "method": "POST",
    "responses": {
      "200": null
    },
    "request": "contract72",
    "requestRequired": true
  },
  {
    "path": "/Emergency/{id}/aar",
    "method": "PUT",
    "responses": {
      "200": "contract73"
    },
    "request": "contract74",
    "requestRequired": true
  },
  {
    "path": "/Emergency/{id}/aar/resource",
    "method": "POST",
    "responses": {
      "200": "contract73"
    },
    "request": "contract75",
    "requestRequired": true
  },
  {
    "path": "/Emergency/{id}/assign",
    "method": "POST",
    "responses": {
      "201": "contract76"
    },
    "request": "contract77",
    "requestRequired": true
  },
  {
    "path": "/Emergency/{id}/teamDetails",
    "method": "GET",
    "responses": {
      "200": "contract78"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Emergency/{id}/coordinationRecipients",
    "method": "GET",
    "responses": {
      "200": "contract36"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Message/{id}",
    "method": "GET",
    "responses": {
      "200": "contract79"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Client/{id}",
    "method": "GET",
    "responses": {
      "200": "contract80"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/ChatMessage/{id}",
    "method": "GET",
    "responses": {
      "200": "contract85"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/ChatMessage/{id}",
    "method": "PUT",
    "responses": {
      "200": "contract85"
    },
    "request": "contract86",
    "requestRequired": true
  },
  {
    "path": "/ChatMessage/{id}",
    "method": "DELETE",
    "responses": {
      "204": null
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/ChatMessage/conversation/{emergencyId}",
    "method": "GET",
    "responses": {
      "200": "contract87"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Block/{id}",
    "method": "GET",
    "responses": {
      "200": "contract89"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Block/{id}",
    "method": "DELETE",
    "responses": {
      "204": null
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Block/user/{id}",
    "method": "PUT",
    "responses": {
      "201": "contract91"
    },
    "request": "contract92",
    "requestRequired": true
  },
  {
    "path": "/Block/org/{id}",
    "method": "PUT",
    "responses": {
      "201": "contract94"
    },
    "request": "contract95",
    "requestRequired": true
  },
  {
    "path": "/Auth/apiTokens/{id}",
    "method": "DELETE",
    "responses": {
      "204": null
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Admin/apiToken/{userId}",
    "method": "POST",
    "responses": {
      "201": "contract101"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Team/{teamId}/deployment/{deploymentId}/embark",
    "method": "POST",
    "responses": {
      "200": "contract1"
    },
    "request": "contract2",
    "requestRequired": true
  },
  {
    "path": "/Team/{teamId}/deployment/{deploymentId}/recover",
    "method": "POST",
    "responses": {
      "200": "contract1"
    },
    "request": "contract2",
    "requestRequired": true
  },
  {
    "path": "/Team/dispatch/{teamId}/status/{newStatus}",
    "method": "POST",
    "responses": {
      "200": null
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Emergency/{emergencyId}/assignTeam/{teamId}",
    "method": "POST",
    "responses": {
      "200": null
    },
    "request": "contract71",
    "requestRequired": true
  },
  {
    "path": "/Emergency/{id}/aar/resource/{resourceId}",
    "method": "DELETE",
    "responses": {
      "200": "contract73"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Emergency/{id}/remove/{staffId}",
    "method": "POST",
    "responses": {
      "204": null
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Emergency/{emergencyId}/participation/{teamId}",
    "method": "GET",
    "responses": {
      "200": "contract109"
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Team/{teamId}/deployment/{deploymentId}/withdraw",
    "method": "POST",
    "responses": {
      "200": "contract1"
    },
    "request": "contract110",
    "requestRequired": true
  },
  {
    "path": "/Emergency/{emergencyId}/participation/{teamId}/{deploymentId}/{staffId}/{membershipId}",
    "method": "DELETE",
    "responses": {
      "204": null
    },
    "request": null,
    "requestRequired": false
  },
  {
    "path": "/Emergency/{emergencyId}/participation/{teamId}/{deploymentId}/{staffId}/{membershipId}/reinstate",
    "method": "POST",
    "responses": {
      "204": null
    },
    "request": null,
    "requestRequired": false
  }
] as const;
export const eventValidators = {
  "Emergency": "contract111",
  "Team": "contract112",
  "Staff": "contract113",
  "Client": "contract114",
  "ChatMessage": "contract115",
  "AuditLog": "contract116",
  "FannedContent": "contract117",
  "Deployment": "contract118",
  "PresenceReport": "contract119",
  "PresenceResult": "contract120"
} as const;
