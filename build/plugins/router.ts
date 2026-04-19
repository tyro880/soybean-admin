import type { RouteMeta } from 'vue-router';
import ElegantVueRouter from '@elegant-router/vue/vite';
import type { RouteKey } from '@elegant-router/types';

interface RouteMetaConfig {
  icon?: string;
  order?: number;
  constant?: boolean;
  hideInMenu?: boolean;
  keepAlive?: boolean;
}

const routeMetaConfigs: Partial<Record<RouteKey, RouteMetaConfig>> = {
  home: {
    icon: 'mdi:monitor-dashboard',
    order: 1
  },
  notification: {
    icon: 'mdi:bell-ring',
    order: 2
  }
};

export function setupElegantRouter() {
  return ElegantVueRouter({
    layouts: {
      base: 'src/layouts/base-layout/index.vue',
      blank: 'src/layouts/blank-layout/index.vue'
    },
    routePathTransformer(routeName, routePath) {
      const key = routeName as RouteKey;

      if (key === 'login') {
        const modules: UnionKey.LoginModule[] = ['pwd-login', 'code-login', 'register', 'reset-pwd', 'bind-wechat'];

        const moduleReg = modules.join('|');

        return `/login/:module(${moduleReg})?`;
      }

      return routePath;
    },
    onRouteMetaGen(routeName) {
      const key = routeName as RouteKey;

      const constantRoutes: RouteKey[] = ['login', '403', '404', '500'];

      const meta: Partial<RouteMeta> = {
        title: key,
        i18nKey: `route.${key}` as App.I18n.I18nKey
      };

      if (constantRoutes.includes(key)) {
        meta.constant = true;
      }

      const config = routeMetaConfigs[key];
      if (config) {
        Object.assign(meta, config);
      }

      return meta;
    }
  });
}
