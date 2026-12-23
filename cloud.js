(function () {
  "use strict";

  const config = Object.freeze({
    url: "https://qhcpblmyfedfjhzmxqwq.supabase.co",
    publishableKey: "sb_publishable__OvBTqyBXFJcwqWowHDKlg_0bSzQ9Uu",
  });

  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    throw new Error("Supabase 客户端没有正确加载。");
  }

  const client = window.supabase.createClient(
    config.url,
    config.publishableKey,
    {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    },
  );

  function redirectUrl() {
    return `${window.location.origin}${window.location.pathname}`;
  }

  window.SeismicCloud = {
    client,

    async getSession() {
      return client.auth.getSession();
    },

    onAuthStateChange(callback) {
      return client.auth.onAuthStateChange((event, session) => {
        window.setTimeout(() => callback(event, session), 0);
      });
    },

    async signIn(email, password) {
      return client.auth.signInWithPassword({ email, password });
    },

    async signUp(email, password) {
      return client.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: redirectUrl(),
        },
      });
    },

    async resendConfirmation(email) {
      return client.auth.resend({
        type: "signup",
        email,
        options: {
          emailRedirectTo: redirectUrl(),
        },
      });
    },

    async requestPasswordReset(email) {
      return client.auth.resetPasswordForEmail(email, {
        redirectTo: redirectUrl(),
      });
    },

    async updatePassword(password) {
      return client.auth.updateUser({ password });
    },

    async signOut() {
      return client.auth.signOut({ scope: "local" });
    },

    async loadProgress(userId) {
      return client
        .from("user_progress")
        .select("state, revision, updated_at")
        .eq("user_id", userId)
        .maybeSingle();
    },

    async saveProgress(state, expectedRevision) {
      return client.rpc("save_user_progress", {
        p_state: state,
        p_expected_revision: expectedRevision,
      });
    },

    subscribeProgress(userId, callback) {
      const channel = client
        .channel(`progress:${userId}`)
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "user_progress",
            filter: `user_id=eq.${userId}`,
          },
          (payload) => callback(payload),
        )
        .subscribe();
      return () => {
        client.removeChannel(channel);
      };
    },
  };
})();
