/* tslint:disable */
/* eslint-disable */
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import type { TsoaRoute } from '@tsoa/runtime';
import {  fetchMiddlewares, ExpressTemplateService } from '@tsoa/runtime';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { WatchlistV2Controller } from './../watchlist/WatchlistV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { VariantTypesV2Controller } from './../variant-types/VariantTypesV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { SuppliersV2Controller } from './../suppliers/SuppliersV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { StockLotsV2Controller } from './../stock-lots/StockLotsV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { ShopsV2Controller } from './../shops/ShopsV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { OrgStorefrontV2Controller } from './../contractors/OrgStorefrontV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { ShopStorefrontV2Controller } from './../shops/ShopStorefrontV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { RequisitionsV2Controller } from './../requisitions/RequisitionsV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { PublicApiTokensController } from './../public-api-tokens/PublicApiTokensController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { PriceAlertsV2Controller } from './../price-alerts/PriceAlertsV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { OrdersV2Controller } from './../orders/OrdersV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { OrderAllocationsV2Controller } from './../orders/OrderAllocationsV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { OnboardingV2Controller } from './../onboarding/OnboardingV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { OffersV2Controller } from './../offers/OffersV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { NotificationPreferencesV2Controller } from './../notification-preferences/NotificationPreferencesV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { MfaController } from './../mfa/MfaController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { AdminMfaController } from './../mfa/MfaController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { WipeRelistV2Controller } from './../listings/WipeRelistV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { StillSellingController } from './../listings/StillSellingController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { ListingsV2Controller } from './../listings/ListingsV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { InventoryV2Controller } from './../inventory/InventoryV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { ScmdbSyncController } from './../integrations/scmdb/ScmdbSyncController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { ImportJobsV2Controller } from './../import-jobs/ImportJobsV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { ImagesV2Controller } from './../images/ImagesV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { HintsV2Controller } from './../hints/HintsV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { HealthController } from './../health/HealthController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { GameItemsV2Controller } from './../game-items/GameItemsV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { WishlistsController } from './../game-data/wishlists/WishlistsController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { WikiController } from './../game-data/wiki/WikiController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { VersionsController } from './../game-data/versions/VersionsController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { ResourcesController } from './../game-data/resources/ResourcesController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { MissionsController } from './../game-data/missions/MissionsController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { MiningController } from './../game-data/mining/MiningController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { CraftingController } from './../game-data/crafting/CraftingController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { BlueprintsController } from './../game-data/blueprints/BlueprintsController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { EmailDeliverabilityController } from './../email/EmailDeliverabilityController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { DiscordLinkedServersV2Controller } from './../discord/DiscordLinkedServersV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { DiscordInstallV2Controller } from './../discord/DiscordInstallV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { DebugV2Controller } from './../debug/DebugV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { DashboardV2Controller } from './../dashboard/DashboardV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { StorefrontEnquiriesV2Controller } from './../contractors/StorefrontEnquiriesV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { ContractorLinksV2Controller } from './../contractors/ContractorLinksV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { ContractAlertsV2Controller } from './../contract-alerts/ContractAlertsV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { CartV2Controller } from './../cart/CartV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { BuyOrdersV2Controller } from './../buy-orders/BuyOrdersV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { AvailabilityV2Controller } from './../availability/AvailabilityV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { AuctionsV2Controller } from './../auctions/AuctionsV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { OrgAnalyticsV2Controller } from './../analytics/OrgAnalyticsV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { AnalyticsV2Controller } from './../analytics/AnalyticsV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { TestAccountsController } from './../admin/TestAccountsController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { FeatureFlagAdminController } from './../admin/FeatureFlagAdminController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { AdminStorefrontEnquiriesController } from './../admin/AdminStorefrontEnquiriesController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { AdminStillSellingCampaignController } from './../admin/AdminStillSellingCampaignController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { AdminSpectrumMigrationController } from './../admin/AdminSpectrumMigrationController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { AdminSiteController } from './../admin/AdminSiteController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { AdminSellerReachabilityController } from './../admin/AdminSellerReachabilityController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { AdminPremiumController } from './../admin/AdminPremiumController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { AdminOrdersV2Controller } from './../admin/AdminOrdersV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { AdminModerationController } from './../admin/AdminModerationController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { AdminIdentityController } from './../admin/AdminIdentityController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { AdminController } from './../admin/AdminController.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { AdminAlertsV2Controller } from './../admin/AdminAlertsV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { AccountPrivacyV2Controller } from './../accounts/AccountPrivacyV2Controller.js';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { AccountDeletionV2Controller } from './../accounts/AccountDeletionV2Controller.js';
import { expressAuthentication } from './../middleware/tsoa-auth.js';
// @ts-ignore - no great way to install types from subpackage
import type { Request as ExRequest, Response as ExResponse, RequestHandler, Router } from 'express';

const expressAuthenticationRecasted = expressAuthentication as (req: ExRequest, securityName: string, scopes?: string[], res?: ExResponse) => Promise<any>;


// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

const models: TsoaRoute.Models = {
    "WatchlistItem": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "query": {"dataType":"string","required":true},
            "game_item_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "item_name": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "item_image_url": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "max_price": {"dataType":"double","required":true},
            "min_quality_tier": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "paused": {"dataType":"boolean","required":true},
            "paused_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "current_lowest": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "last_notified_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "created_at": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WatchlistResponse": {
        "dataType": "refObject",
        "properties": {
            "items": {"dataType":"array","array":{"dataType":"refObject","ref":"WatchlistItem"},"required":true},
            "max_items": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AddWatchlistItemRequest": {
        "dataType": "refObject",
        "properties": {
            "game_item_id": {"dataType":"string"},
            "query": {"dataType":"string"},
            "max_price": {"dataType":"integer","required":true,"validators":{"minimum":{"value":2},"maximum":{"value":2147483647}}},
            "min_quality_tier": {"dataType":"union","subSchemas":[{"dataType":"integer"},{"dataType":"enum","enums":[null]}],"validators":{"minimum":{"value":1},"maximum":{"value":5}}},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdateWatchlistItemRequest": {
        "dataType": "refObject",
        "properties": {
            "max_price": {"dataType":"integer","validators":{"minimum":{"value":2},"maximum":{"value":2147483647}}},
            "min_quality_tier": {"dataType":"union","subSchemas":[{"dataType":"integer"},{"dataType":"enum","enums":[null]}],"validators":{"minimum":{"value":1},"maximum":{"value":5}}},
            "paused": {"dataType":"boolean"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "VariantType": {
        "dataType": "refObject",
        "properties": {
            "variant_type_id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "display_name": {"dataType":"string","required":true},
            "description": {"dataType":"string"},
            "affects_pricing": {"dataType":"boolean","required":true},
            "searchable": {"dataType":"boolean","required":true},
            "filterable": {"dataType":"boolean","required":true},
            "value_type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["integer"]},{"dataType":"enum","enums":["decimal"]},{"dataType":"enum","enums":["string"]},{"dataType":"enum","enums":["enum"]}],"required":true},
            "min_value": {"dataType":"double"},
            "max_value": {"dataType":"double"},
            "allowed_values": {"dataType":"array","array":{"dataType":"string"}},
            "display_order": {"dataType":"double","required":true},
            "icon": {"dataType":"string"},
            "created_at": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GetVariantTypesResponse": {
        "dataType": "refObject",
        "properties": {
            "variant_types": {"dataType":"array","array":{"dataType":"refObject","ref":"VariantType"},"required":true},
            "total": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SupplierEntityInfo": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "username": {"dataType":"string","required":true},
            "display_name": {"dataType":"string","required":true},
            "avatar": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "kind": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["user"]},{"dataType":"enum","enums":["contractor"]}],"required":true},
            "spectrum_id": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SupplierTier": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["preferred"]},{"dataType":"enum","enums":["approved"]},{"dataType":"enum","enums":["restricted"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SupplierStatus": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["active"]},{"dataType":"enum","enums":["suspended"]},{"dataType":"enum","enums":["removed"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SupplierRelationship": {
        "dataType": "refObject",
        "properties": {
            "relationship_id": {"dataType":"string","required":true},
            "aggregator": {"ref":"SupplierEntityInfo","required":true},
            "supplier": {"ref":"SupplierEntityInfo","required":true},
            "tier": {"dataType":"union","subSchemas":[{"ref":"SupplierTier"},{"dataType":"enum","enums":[null]}]},
            "notes": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "status": {"ref":"SupplierStatus","required":true},
            "created_at": {"dataType":"string","required":true},
            "updated_at": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GetSuppliersResponse": {
        "dataType": "refObject",
        "properties": {
            "suppliers": {"dataType":"array","array":{"dataType":"refObject","ref":"SupplierRelationship"},"required":true},
            "total": {"dataType":"double","required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AddSupplierResponse": {
        "dataType": "refObject",
        "properties": {
            "relationship": {"ref":"SupplierRelationship","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AddSupplierRequest": {
        "dataType": "refObject",
        "properties": {
            "supplier_id": {"dataType":"string"},
            "supplier_contractor_id": {"dataType":"string"},
            "tier": {"ref":"SupplierTier"},
            "notes": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdateSupplierResponse": {
        "dataType": "refObject",
        "properties": {
            "relationship": {"ref":"SupplierRelationship","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdateSupplierRequest": {
        "dataType": "refObject",
        "properties": {
            "tier": {"dataType":"union","subSchemas":[{"ref":"SupplierTier"},{"dataType":"enum","enums":[null]}]},
            "notes": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "status": {"ref":"SupplierStatus"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "VariantAttributes": {
        "dataType": "refObject",
        "properties": {
            "quality_tier": {"dataType":"double"},
            "quality_value": {"dataType":"double"},
            "crafted_source": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["crafted"]},{"dataType":"enum","enums":["store"]},{"dataType":"enum","enums":["looted"]},{"dataType":"enum","enums":["unknown"]},{"dataType":"enum","enums":["duped"]}]},
            "blueprint_tier": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StockLotVariant": {
        "dataType": "refObject",
        "properties": {
            "variant_id": {"dataType":"string","required":true},
            "attributes": {"ref":"VariantAttributes","required":true},
            "display_name": {"dataType":"string","required":true},
            "short_name": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "LocationInfo": {
        "dataType": "refObject",
        "properties": {
            "location_id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "is_preset": {"dataType":"boolean","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OwnerInfo": {
        "dataType": "refObject",
        "properties": {
            "user_id": {"dataType":"string","required":true},
            "username": {"dataType":"string","required":true},
            "display_name": {"dataType":"string"},
            "avatar_url": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StockLotDetail": {
        "dataType": "refObject",
        "properties": {
            "lot_id": {"dataType":"string","required":true},
            "item_id": {"dataType":"string","required":true},
            "listing_id": {"dataType":"string","required":true},
            "listing_title": {"dataType":"string","required":true},
            "game_item_name": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "listing_photo": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "variant": {"ref":"StockLotVariant","required":true},
            "quantity_total": {"dataType":"double","required":true},
            "quantity_allocated": {"dataType":"double","required":true},
            "location": {"dataType":"union","subSchemas":[{"ref":"LocationInfo"},{"dataType":"enum","enums":[null]}],"required":true},
            "owner": {"dataType":"union","subSchemas":[{"ref":"OwnerInfo"},{"dataType":"enum","enums":[null]}],"required":true},
            "listed": {"dataType":"boolean","required":true},
            "notes": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "crafted_by": {"dataType":"string"},
            "crafted_at": {"dataType":"string"},
            "created_at": {"dataType":"string","required":true},
            "updated_at": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdateStockLotResponse": {
        "dataType": "refObject",
        "properties": {
            "lot": {"ref":"StockLotDetail","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CreateStockLotRequest": {
        "dataType": "refObject",
        "properties": {
            "item_id": {"dataType":"string","required":true},
            "quantity": {"dataType":"double","required":true},
            "variant_attributes": {"ref":"VariantAttributes","required":true},
            "location_id": {"dataType":"string"},
            "listed": {"dataType":"boolean"},
            "notes": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GetStockLotsResponse": {
        "dataType": "refObject",
        "properties": {
            "lots": {"dataType":"array","array":{"dataType":"refObject","ref":"StockLotDetail"},"required":true},
            "total": {"dataType":"double","required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdateStockLotRequest": {
        "dataType": "refObject",
        "properties": {
            "quantity_total": {"dataType":"double"},
            "listed": {"dataType":"boolean"},
            "location_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "notes": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "variant_attributes": {"ref":"VariantAttributes"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BulkUpdateResult": {
        "dataType": "refObject",
        "properties": {
            "lot_id": {"dataType":"string","required":true},
            "success": {"dataType":"boolean","required":true},
            "error": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BulkUpdateStockLotsResponse": {
        "dataType": "refObject",
        "properties": {
            "results": {"dataType":"array","array":{"dataType":"refObject","ref":"BulkUpdateResult"},"required":true},
            "success_count": {"dataType":"double","required":true},
            "failure_count": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BulkLotUpdate": {
        "dataType": "refObject",
        "properties": {
            "lot_id": {"dataType":"string","required":true},
            "quantity_total": {"dataType":"double"},
            "listed": {"dataType":"boolean"},
            "location_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BulkUpdateStockLotsRequest": {
        "dataType": "refObject",
        "properties": {
            "updates": {"dataType":"array","array":{"dataType":"refObject","ref":"BulkLotUpdate"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ShopResponse": {
        "dataType": "refObject",
        "properties": {
            "shop_id": {"dataType":"string","required":true},
            "slug": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "description": {"dataType":"string","required":true},
            "banner": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "logo": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "owner_user_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "is_org_owned": {"dataType":"boolean","required":true},
            "owner_contractor_spectrum_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "supported_languages": {"dataType":"array","array":{"dataType":"string"},"required":true},
            "tags": {"dataType":"array","array":{"dataType":"string"},"required":true},
            "accepts_custom_orders": {"dataType":"boolean","required":true},
            "market_order_template": {"dataType":"string","required":true},
            "default_pickup_method": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "status": {"dataType":"string","required":true},
            "created_at": {"dataType":"string","required":true},
            "updated_at": {"dataType":"string","required":true},
            "banner_url": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "official_server_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "discord_thread_channel_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "badge_ids": {"dataType":"array","array":{"dataType":"string"},"required":true},
            "permissions": {"dataType":"nestedObjectLiteral","nestedProperties":{"manage_orders":{"dataType":"boolean","required":true},"manage_stock":{"dataType":"boolean","required":true},"manage_market":{"dataType":"boolean","required":true},"can_manage":{"dataType":"boolean","required":true}}},
            "logo_url": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CreateShopRequest": {
        "dataType": "refObject",
        "properties": {
            "name": {"dataType":"string","required":true},
            "slug": {"dataType":"string"},
            "description": {"dataType":"string"},
            "banner": {"dataType":"string"},
            "logo": {"dataType":"string"},
            "contractor_id": {"dataType":"string"},
            "supported_languages": {"dataType":"array","array":{"dataType":"string"}},
            "tags": {"dataType":"array","array":{"dataType":"string"}},
            "accepts_custom_orders": {"dataType":"boolean"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "QuickCreateShopRequest": {
        "dataType": "refObject",
        "properties": {
            "owner_type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["user"]},{"dataType":"enum","enums":["contractor"]}],"required":true},
            "contractor_id": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ShopOwnerInfo": {
        "dataType": "refObject",
        "properties": {
            "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["user"]},{"dataType":"enum","enums":["contractor"]}],"required":true},
            "slug": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "avatar_url": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ShopMetricsResponse": {
        "dataType": "refObject",
        "properties": {
            "total_orders": {"dataType":"double","required":true},
            "total_completed": {"dataType":"double","required":true},
            "avg_completion_hours": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "streak": {"dataType":"double","required":true},
            "response_rate": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "LastSeenBucket": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["today"]},{"dataType":"enum","enums":["this_week"]},{"dataType":"enum","enums":["this_month"]},{"dataType":"enum","enums":["over_a_month"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ReplyTimeBucket": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["within_hour"]},{"dataType":"enum","enums":["within_hours"]},{"dataType":"enum","enums":["within_day"]},{"dataType":"enum","enums":["within_days"]},{"dataType":"enum","enums":["slow"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SellerActivity": {
        "dataType": "refObject",
        "properties": {
            "last_seen": {"dataType":"union","subSchemas":[{"ref":"LastSeenBucket"},{"dataType":"enum","enums":[null]}],"required":true},
            "reply_time": {"dataType":"union","subSchemas":[{"ref":"ReplyTimeBucket"},{"dataType":"enum","enums":[null]}],"required":true},
            "reply_sample_size": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "completed_orders": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ShopPublicResponse": {
        "dataType": "refObject",
        "properties": {
            "shop_id": {"dataType":"string","required":true},
            "slug": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "description": {"dataType":"string","required":true},
            "banner_url": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "logo_url": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "supported_languages": {"dataType":"array","array":{"dataType":"string"},"required":true},
            "tags": {"dataType":"array","array":{"dataType":"string"},"required":true},
            "accepts_custom_orders": {"dataType":"boolean","required":true},
            "status": {"dataType":"string","required":true},
            "created_at": {"dataType":"string","required":true},
            "rating": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "rating_count": {"dataType":"double","required":true},
            "badge_ids": {"dataType":"array","array":{"dataType":"string"},"required":true},
            "owner_spectrum_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "owner": {"ref":"ShopOwnerInfo"},
            "listing_count": {"dataType":"double"},
            "service_count": {"dataType":"double"},
            "total_sales": {"dataType":"double"},
            "metrics": {"ref":"ShopMetricsResponse"},
            "activity": {"ref":"SellerActivity"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ShopSlugUnavailableReason": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["invalid"]},{"dataType":"enum","enums":["reserved_word"]},{"dataType":"enum","enums":["reserved_org"]},{"dataType":"enum","enums":["reserved_user"]},{"dataType":"enum","enums":["taken"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ReservedShopSlug": {
        "dataType": "refEnum",
        "enums": ["mine","quick","by-owner","slug-availability","create","game","new","edit","settings","manage","dashboard","admin","api","all","browse","search","directory","explore","featured","popular","trending","top","categories","category","tags","reviews","listings","services","orders","stock","customers","help","about","support","login","logout","signup","register","account","profile","shop","shops","market","sc-market","scmarket","official","staff","moderator","system","root","null","undefined","index","www","static","assets"],
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ShopSlugAvailabilityResponse": {
        "dataType": "refObject",
        "properties": {
            "slug": {"dataType":"string","required":true},
            "available": {"dataType":"boolean","required":true},
            "reason": {"ref":"ShopSlugUnavailableReason"},
            "message": {"dataType":"string"},
            "reserved_for": {"dataType":"string"},
            "reserved_word": {"ref":"ReservedShopSlug"},
            "suggestions": {"dataType":"array","array":{"dataType":"string"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdateShopRequest": {
        "dataType": "refObject",
        "properties": {
            "name": {"dataType":"string"},
            "slug": {"dataType":"string"},
            "description": {"dataType":"string"},
            "banner": {"dataType":"string"},
            "logo": {"dataType":"string"},
            "supported_languages": {"dataType":"array","array":{"dataType":"string"}},
            "market_order_template": {"dataType":"string"},
            "default_pickup_method": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "tags": {"dataType":"array","array":{"dataType":"string"}},
            "accepts_custom_orders": {"dataType":"boolean"},
            "official_server_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "discord_thread_channel_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ShopReviewResponse": {
        "dataType": "refObject",
        "properties": {
            "review_id": {"dataType":"string","required":true},
            "rating": {"dataType":"double","required":true},
            "comment": {"dataType":"string","required":true},
            "created_at": {"dataType":"string","required":true},
            "author": {"dataType":"nestedObjectLiteral","nestedProperties":{"avatar":{"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},"display_name":{"dataType":"string","required":true},"username":{"dataType":"string","required":true},"user_id":{"dataType":"string","required":true}},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ShopWebhookResponse": {
        "dataType": "refObject",
        "properties": {
            "webhook_id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "webhook_url": {"dataType":"string","required":true},
            "shop_id": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CreateShopWebhookRequest": {
        "dataType": "refObject",
        "properties": {
            "name": {"dataType":"string","required":true},
            "webhook_url": {"dataType":"string","required":true},
            "actions": {"dataType":"array","array":{"dataType":"string"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "TransferShopRequest": {
        "dataType": "refObject",
        "properties": {
            "target_type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["user"]},{"dataType":"enum","enums":["contractor"]}],"required":true},
            "target_id": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ShopBlocklistEntry": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "user_id": {"dataType":"string","required":true},
            "username": {"dataType":"string","required":true},
            "display_name": {"dataType":"string","required":true},
            "avatar": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "reason": {"dataType":"string","required":true},
            "created_at": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BlockUserRequest": {
        "dataType": "refObject",
        "properties": {
            "username": {"dataType":"string","required":true},
            "reason": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ShopCustomerEntry": {
        "dataType": "refObject",
        "properties": {
            "user_id": {"dataType":"string","required":true},
            "username": {"dataType":"string","required":true},
            "display_name": {"dataType":"string","required":true},
            "avatar": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "order_count": {"dataType":"double","required":true},
            "fulfilled_count": {"dataType":"double","required":true},
            "total_spent": {"dataType":"double","required":true},
            "last_order_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ShopCustomersResponse": {
        "dataType": "refObject",
        "properties": {
            "items": {"dataType":"array","array":{"dataType":"refObject","ref":"ShopCustomerEntry"},"required":true},
            "total": {"dataType":"double","required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OrderSettingType": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["offer_message"]},{"dataType":"enum","enums":["order_message"]},{"dataType":"enum","enums":["require_availability"]},{"dataType":"enum","enums":["stock_subtraction_timing"]},{"dataType":"enum","enums":["min_order_size"]},{"dataType":"enum","enums":["max_order_size"]},{"dataType":"enum","enums":["min_order_value"]},{"dataType":"enum","enums":["max_order_value"]},{"dataType":"enum","enums":["allocation_mode"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ShopOrderSettingResponse": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "entity_type": {"dataType":"enum","enums":["shop"],"required":true},
            "entity_id": {"dataType":"string","required":true},
            "setting_type": {"ref":"OrderSettingType","required":true},
            "message_content": {"dataType":"string","required":true},
            "enabled": {"dataType":"boolean","required":true},
            "created_at": {"dataType":"string","required":true},
            "updated_at": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpsertShopOrderSettingRequest": {
        "dataType": "refObject",
        "properties": {
            "message_content": {"dataType":"string","required":true},
            "enabled": {"dataType":"boolean","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StorefrontActivity": {
        "dataType": "refObject",
        "properties": {
            "orders_90d": {"dataType":"double","required":true},
            "orders_365d": {"dataType":"double","required":true},
            "reviews_90d": {"dataType":"double","required":true},
            "listings_updated_90d": {"dataType":"double","required":true},
            "services_posted_90d": {"dataType":"double","required":true},
            "score": {"dataType":"double","required":true},
            "stale": {"dataType":"boolean","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StorefrontCard": {
        "dataType": "refObject",
        "properties": {
            "spectrum_id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "logo_url": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "tagline": {"dataType":"string","required":true},
            "fields": {"dataType":"array","array":{"dataType":"string"},"required":true},
            "active_listings": {"dataType":"double","required":true},
            "active_services": {"dataType":"double","required":true},
            "services_shop_slug": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "completed_orders": {"dataType":"double","required":true},
            "avg_rating": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "rating_count": {"dataType":"double","required":true},
            "showcase": {"dataType":"boolean","required":true},
            "activity": {"ref":"StorefrontActivity","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StorefrontsResponse": {
        "dataType": "refObject",
        "properties": {
            "storefronts": {"dataType":"array","array":{"dataType":"refObject","ref":"StorefrontCard"},"required":true},
            "total": {"dataType":"double","required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
            "fields": {"dataType":"array","array":{"dataType":"string"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StorefrontTrust": {
        "dataType": "refObject",
        "properties": {
            "completed_orders": {"dataType":"double","required":true},
            "avg_rating": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "rating_count": {"dataType":"double","required":true},
            "response_rate": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "avg_completion_hours": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "members": {"dataType":"double","required":true},
            "active_listings": {"dataType":"double","required":true},
            "active_services": {"dataType":"double","required":true},
            "on_sc_market_since": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StorefrontShop": {
        "dataType": "refObject",
        "properties": {
            "slug": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "logo_url": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "listing_count": {"dataType":"double","required":true},
            "service_count": {"dataType":"double","required":true},
            "rating": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "rating_count": {"dataType":"double","required":true},
            "completed_orders": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StorefrontService": {
        "dataType": "refObject",
        "properties": {
            "service_id": {"dataType":"string","required":true},
            "service_name": {"dataType":"string","required":true},
            "kind": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "cost": {"dataType":"double","required":true},
            "payment_type": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ScOrgsCommunity": {
        "dataType": "refObject",
        "properties": {
            "url": {"dataType":"string","required":true},
            "headline": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "member_count": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "focus_tags": {"dataType":"array","array":{"dataType":"string"},"required":true},
            "playstyle_tags": {"dataType":"array","array":{"dataType":"string"},"required":true},
            "languages": {"dataType":"array","array":{"dataType":"string"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OrgStorefront": {
        "dataType": "refObject",
        "properties": {
            "spectrum_id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "logo_url": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "banner_url": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "verified": {"dataType":"boolean","required":true},
            "trust": {"ref":"StorefrontTrust","required":true},
            "shops": {"dataType":"array","array":{"dataType":"refObject","ref":"StorefrontShop"},"required":true},
            "services": {"dataType":"array","array":{"dataType":"refObject","ref":"StorefrontService"},"required":true},
            "recruiting": {"dataType":"union","subSchemas":[{"ref":"ScOrgsCommunity"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BrandingMembersCriterion": {
        "dataType": "refObject",
        "properties": {
            "met": {"dataType":"boolean","required":true},
            "count": {"dataType":"double","required":true},
            "required": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BrandingActivityCriterion": {
        "dataType": "refObject",
        "properties": {
            "met": {"dataType":"boolean","required":true},
            "recent_listings": {"dataType":"double","required":true},
            "recent_orders": {"dataType":"double","required":true},
            "window_days": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BrandingCriteria": {
        "dataType": "refObject",
        "properties": {
            "rsi_verified": {"dataType":"boolean","required":true},
            "members": {"ref":"BrandingMembersCriterion","required":true},
            "activity": {"ref":"BrandingActivityCriterion","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BrandingCriterionKey": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["rsi_verified"]},{"dataType":"enum","enums":["members"]},{"dataType":"enum","enums":["activity"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OrgBrandingStatus": {
        "dataType": "refObject",
        "properties": {
            "unlocked": {"dataType":"boolean","required":true},
            "source": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["grant"]},{"dataType":"enum","enums":["criteria"]},{"dataType":"enum","enums":[null]}],"required":true},
            "eligible": {"dataType":"boolean","required":true},
            "criteria": {"ref":"BrandingCriteria","required":true},
            "missing": {"dataType":"array","array":{"dataType":"refAlias","ref":"BrandingCriterionKey"},"required":true},
            "reason": {"dataType":"string","required":true},
            "custom_domain": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OnboardingStepKey": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["verify"]},{"dataType":"enum","enums":["shop"]},{"dataType":"enum","enums":["listing"]},{"dataType":"enum","enums":["discord"]},{"dataType":"enum","enums":["members"]},{"dataType":"enum","enums":["branding"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OnboardingStep": {
        "dataType": "refObject",
        "properties": {
            "key": {"ref":"OnboardingStepKey","required":true},
            "done": {"dataType":"boolean","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OnboardingChecklist": {
        "dataType": "refObject",
        "properties": {
            "steps": {"dataType":"array","array":{"dataType":"refObject","ref":"OnboardingStep"},"required":true},
            "done_count": {"dataType":"double","required":true},
            "total": {"dataType":"double","required":true},
            "shop_slug": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "DirectoryReason": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["listed"]},{"dataType":"enum","enums":["hidden_by_setting"]},{"dataType":"enum","enums":["members_only"]},{"dataType":"enum","enums":["no_public_content"]},{"dataType":"enum","enums":["not_verified"]},{"dataType":"enum","enums":["personal_shop"]},{"dataType":"enum","enums":["org_not_listed"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StorefrontDirectoryStatus": {
        "dataType": "refObject",
        "properties": {
            "show_in_directory": {"dataType":"boolean","required":true},
            "can_change": {"dataType":"boolean","required":true},
            "listed": {"dataType":"boolean","required":true},
            "reason": {"ref":"DirectoryReason","required":true},
            "members_only": {"dataType":"boolean","required":true},
            "public_listings": {"dataType":"double","required":true},
            "private_listings": {"dataType":"double","required":true},
            "active_services": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OrgStorefrontStatusResponse": {
        "dataType": "refObject",
        "properties": {
            "spectrum_id": {"dataType":"string","required":true},
            "branding": {"ref":"OrgBrandingStatus","required":true},
            "onboarding": {"ref":"OnboardingChecklist","required":true},
            "directory": {"ref":"StorefrontDirectoryStatus","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StorefrontDirectoryRequest": {
        "dataType": "refObject",
        "properties": {
            "show_in_directory": {"dataType":"boolean","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "RequisitionLineItem": {
        "dataType": "refObject",
        "properties": {
            "requisition_item_id": {"dataType":"string","required":true},
            "game_item_id": {"dataType":"string","required":true},
            "game_item_name": {"dataType":"string","required":true},
            "quantity": {"dataType":"double","required":true},
            "price_per_unit": {"dataType":"double","required":true},
            "fulfilled_quantity": {"dataType":"double","required":true},
            "quality_tier_min": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}]},
            "quality_tier_max": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}]},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CreateRequisitionResponse": {
        "dataType": "refObject",
        "properties": {
            "order_id": {"dataType":"string","required":true},
            "offer_session_id": {"dataType":"string","required":true},
            "status": {"dataType":"string","required":true},
            "items": {"dataType":"array","array":{"dataType":"refObject","ref":"RequisitionLineItem"},"required":true},
            "created_at": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CreateRequisitionItem": {
        "dataType": "refObject",
        "properties": {
            "game_item_id": {"dataType":"string","required":true},
            "quantity": {"dataType":"double","required":true},
            "price_per_unit": {"dataType":"double","required":true},
            "quality_tier_min": {"dataType":"double"},
            "quality_tier_max": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CreateRequisitionRequest": {
        "dataType": "refObject",
        "properties": {
            "target_supplier_id": {"dataType":"string"},
            "target_contractor_id": {"dataType":"string"},
            "title": {"dataType":"string","required":true},
            "description": {"dataType":"string"},
            "items": {"dataType":"array","array":{"dataType":"refObject","ref":"CreateRequisitionItem"},"required":true},
            "buy_order_id": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "RequisitionDetail": {
        "dataType": "refObject",
        "properties": {
            "order_id": {"dataType":"string","required":true},
            "offer_session_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "status": {"dataType":"string","required":true},
            "kind": {"dataType":"enum","enums":["requisition"],"required":true},
            "title": {"dataType":"string","required":true},
            "description": {"dataType":"string","required":true},
            "buyer": {"dataType":"nestedObjectLiteral","nestedProperties":{"avatar":{"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},"display_name":{"dataType":"string","required":true},"username":{"dataType":"string","required":true},"user_id":{"dataType":"string","required":true}},"required":true},
            "supplier": {"dataType":"union","subSchemas":[{"dataType":"nestedObjectLiteral","nestedProperties":{"avatar":{"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},"display_name":{"dataType":"string","required":true},"username":{"dataType":"string","required":true},"user_id":{"dataType":"string","required":true}}},{"dataType":"enum","enums":[null]}],"required":true},
            "supplier_contractor": {"dataType":"union","subSchemas":[{"dataType":"nestedObjectLiteral","nestedProperties":{"avatar":{"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},"name":{"dataType":"string","required":true},"spectrum_id":{"dataType":"string","required":true},"contractor_id":{"dataType":"string","required":true}}},{"dataType":"enum","enums":[null]}],"required":true},
            "items": {"dataType":"array","array":{"dataType":"refObject","ref":"RequisitionLineItem"},"required":true},
            "total_price": {"dataType":"double","required":true},
            "created_at": {"dataType":"string","required":true},
            "updated_at": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GetRequisitionsResponse": {
        "dataType": "refObject",
        "properties": {
            "requisitions": {"dataType":"array","array":{"dataType":"refObject","ref":"RequisitionDetail"},"required":true},
            "total": {"dataType":"double","required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OfferRequisitionItem": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "offer_id": {"dataType":"string","required":true},
            "game_item_id": {"dataType":"string","required":true},
            "game_item_name": {"dataType":"string","required":true},
            "quantity": {"dataType":"double","required":true},
            "price_per_unit": {"dataType":"double","required":true},
            "listing_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "listing_title": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OfferRequisitionItemInput": {
        "dataType": "refObject",
        "properties": {
            "game_item_id": {"dataType":"string","required":true},
            "quantity": {"dataType":"double","required":true},
            "price_per_unit": {"dataType":"double","required":true},
            "listing_id": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SetOfferRequisitionItemsRequest": {
        "dataType": "refObject",
        "properties": {
            "offer_id": {"dataType":"string","required":true},
            "items": {"dataType":"array","array":{"dataType":"refObject","ref":"OfferRequisitionItemInput"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "PublicScope": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["shops:read"]},{"dataType":"enum","enums":["listings:read"]},{"dataType":"enum","enums":["stock:read"]},{"dataType":"enum","enums":["orders:read"]},{"dataType":"enum","enums":["orders:write"]},{"dataType":"enum","enums":["offers:read"]},{"dataType":"enum","enums":["offers:write"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "PublicTokenPreset": {
        "dataType": "refAlias",
        "type": {"dataType":"enum","enums":["shop_sync","order_desk","read_only"],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "PublicApiTokenPresetInfo": {
        "dataType": "refObject",
        "properties": {
            "id": {"ref":"PublicTokenPreset","required":true},
            "scopes": {"dataType":"array","array":{"dataType":"refAlias","ref":"PublicScope"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "PublicApiTokenOrg": {
        "dataType": "refObject",
        "properties": {
            "contractor_id": {"dataType":"string","required":true},
            "spectrum_id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "PublicApiTokenOptions": {
        "dataType": "refObject",
        "properties": {
            "scopes": {"dataType":"array","array":{"dataType":"refAlias","ref":"PublicScope"},"required":true},
            "presets": {"dataType":"array","array":{"dataType":"refObject","ref":"PublicApiTokenPresetInfo"},"required":true},
            "default_lifetime_days": {"dataType":"double","required":true},
            "max_lifetime_days": {"dataType":"double","required":true},
            "max_active_tokens": {"dataType":"double","required":true},
            "orgs": {"dataType":"array","array":{"dataType":"refObject","ref":"PublicApiTokenOrg"},"required":true},
            "legacy_sunset_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "PublicApiTokenSummary": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "description": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "preset": {"dataType":"string","required":true},
            "scopes": {"dataType":"array","array":{"dataType":"string"},"required":true},
            "orgs": {"dataType":"array","array":{"dataType":"refObject","ref":"PublicApiTokenOrg"},"required":true},
            "token_hint": {"dataType":"string","required":true},
            "expires_at": {"dataType":"string","required":true},
            "last_used_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "revoked_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "created_at": {"dataType":"string","required":true},
            "requests_30d": {"dataType":"double","required":true},
            "status": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["active"]},{"dataType":"enum","enums":["expired"]},{"dataType":"enum","enums":["revoked"]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "PublicApiTokenList": {
        "dataType": "refObject",
        "properties": {
            "tokens": {"dataType":"array","array":{"dataType":"refObject","ref":"PublicApiTokenSummary"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CreatedPublicApiToken": {
        "dataType": "refObject",
        "properties": {
            "token": {"dataType":"string","required":true},
            "summary": {"ref":"PublicApiTokenSummary","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CreatePublicApiTokenRequest": {
        "dataType": "refObject",
        "properties": {
            "name": {"dataType":"string","required":true,"validators":{"maxLength":{"value":100}}},
            "description": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"validators":{"maxLength":{"value":500}}},
            "preset": {"ref":"PublicTokenPreset","required":true},
            "org_spectrum_ids": {"dataType":"array","array":{"dataType":"string"},"required":true},
            "expires_in_days": {"dataType":"integer","required":true,"validators":{"minimum":{"value":1},"maximum":{"value":365}}},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "PriceAlertPreferences": {
        "dataType": "refObject",
        "properties": {
            "site": {"dataType":"boolean","required":true},
            "push": {"dataType":"boolean","required":true},
            "email": {"dataType":"boolean","required":true},
            "discord": {"dataType":"boolean","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdatePriceAlertPreferencesRequest": {
        "dataType": "refObject",
        "properties": {
            "site": {"dataType":"boolean"},
            "push": {"dataType":"boolean"},
            "email": {"dataType":"boolean"},
            "discord": {"dataType":"boolean"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OrderMarketListingV1": {
        "dataType": "refObject",
        "properties": {
            "listing_id": {"dataType":"string","required":true},
            "quantity": {"dataType":"double","required":true},
            "title": {"dataType":"string","required":true},
            "price": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OrderVariantItem": {
        "dataType": "refObject",
        "properties": {
            "order_item_id": {"dataType":"string","required":true},
            "variant_id": {"dataType":"string","required":true},
            "quantity": {"dataType":"double","required":true},
            "price_per_unit": {"dataType":"double","required":true},
            "attributes": {"ref":"VariantAttributes","required":true},
            "display_name": {"dataType":"string","required":true},
            "short_name": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OrderMarketListingV2": {
        "dataType": "refObject",
        "properties": {
            "listing_id": {"dataType":"string","required":true},
            "quantity": {"dataType":"double","required":true},
            "title": {"dataType":"string","required":true},
            "price": {"dataType":"double","required":true},
            "photo": {"dataType":"string"},
            "v2_variants": {"dataType":"array","array":{"dataType":"refObject","ref":"OrderVariantItem"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OrderVariantDetail": {
        "dataType": "refObject",
        "properties": {
            "variant_id": {"dataType":"string","required":true},
            "attributes": {"ref":"VariantAttributes","required":true},
            "display_name": {"dataType":"string","required":true},
            "short_name": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OrderItemDetail": {
        "dataType": "refObject",
        "properties": {
            "order_item_id": {"dataType":"string","required":true},
            "listing_id": {"dataType":"string","required":true},
            "item_id": {"dataType":"string","required":true},
            "listing_title": {"dataType":"string","required":true},
            "variant": {"ref":"OrderVariantDetail","required":true},
            "quantity": {"dataType":"double","required":true},
            "price_per_unit": {"dataType":"double","required":true},
            "subtotal": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GetOrderDetailResponse": {
        "dataType": "refObject",
        "properties": {
            "order_id": {"dataType":"string","required":true},
            "buyer": {"dataType":"nestedObjectLiteral","nestedProperties":{"avatar":{"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},"display_name":{"dataType":"string","required":true},"username":{"dataType":"string","required":true},"user_id":{"dataType":"string","required":true}},"required":true},
            "seller": {"dataType":"nestedObjectLiteral","nestedProperties":{"slug":{"dataType":"string","required":true},"name":{"dataType":"string","required":true},"shop_id":{"dataType":"string","required":true}},"required":true},
            "total_price": {"dataType":"double","required":true},
            "status": {"dataType":"string","required":true},
            "kind": {"dataType":"string","required":true},
            "title": {"dataType":"string","required":true},
            "description": {"dataType":"string","required":true},
            "payment_type": {"dataType":"string","required":true},
            "offer_session_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "created_at": {"dataType":"string","required":true},
            "updated_at": {"dataType":"string","required":true},
            "market_listings": {"dataType":"array","array":{"dataType":"refObject","ref":"OrderMarketListingV1"},"required":true},
            "market_listings_v2": {"dataType":"array","array":{"dataType":"refObject","ref":"OrderMarketListingV2"},"required":true},
            "items": {"dataType":"array","array":{"dataType":"refObject","ref":"OrderItemDetail"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OrderPreview": {
        "dataType": "refObject",
        "properties": {
            "order_id": {"dataType":"string","required":true},
            "title": {"dataType":"string","required":true},
            "total_price": {"dataType":"double","required":true},
            "status": {"dataType":"string","required":true},
            "created_at": {"dataType":"string","required":true},
            "updated_at": {"dataType":"string","required":true},
            "buyer_username": {"dataType":"string","required":true},
            "shop_name": {"dataType":"string","required":true},
            "shop_slug": {"dataType":"string","required":true},
            "item_count": {"dataType":"double","required":true},
            "quality_tier_min": {"dataType":"double"},
            "quality_tier_max": {"dataType":"double"},
            "buyer_avatar": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "shop_logo": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GetOrdersResponse": {
        "dataType": "refObject",
        "properties": {
            "orders": {"dataType":"array","array":{"dataType":"refObject","ref":"OrderPreview"},"required":true},
            "total": {"dataType":"double","required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ListingOrderSummary": {
        "dataType": "refObject",
        "properties": {
            "order_id": {"dataType":"string","required":true},
            "status": {"dataType":"string","required":true},
            "created_at": {"dataType":"string","required":true},
            "buyer_name": {"dataType":"string","required":true},
            "quantity": {"dataType":"double","required":true},
            "price_per_unit": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ListingOfferSummary": {
        "dataType": "refObject",
        "properties": {
            "session_id": {"dataType":"string","required":true},
            "status": {"dataType":"string","required":true},
            "created_at": {"dataType":"string","required":true},
            "buyer_name": {"dataType":"string","required":true},
            "quantity": {"dataType":"double","required":true},
            "price_per_unit": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OrdersByListingResponse": {
        "dataType": "refObject",
        "properties": {
            "orders": {"dataType":"array","array":{"dataType":"refObject","ref":"ListingOrderSummary"},"required":true},
            "offers": {"dataType":"array","array":{"dataType":"refObject","ref":"ListingOfferSummary"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OrderAllocationLot": {
        "dataType": "refObject",
        "properties": {
            "lot_id": {"dataType":"string","required":true},
            "quantity_available": {"dataType":"double","required":true},
            "listed": {"dataType":"boolean","required":true},
            "location": {"dataType":"union","subSchemas":[{"ref":"LocationInfo"},{"dataType":"enum","enums":[null]}],"required":true},
            "owner": {"dataType":"union","subSchemas":[{"ref":"OwnerInfo"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OrderAllocation": {
        "dataType": "refObject",
        "properties": {
            "allocation_id": {"dataType":"string","required":true},
            "order_item_id": {"dataType":"string","required":true},
            "lot_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "quantity": {"dataType":"double","required":true},
            "allocated_by": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "created_at": {"dataType":"string","required":true},
            "updated_at": {"dataType":"string","required":true},
            "lot": {"dataType":"union","subSchemas":[{"ref":"OrderAllocationLot"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OrderAllocationLine": {
        "dataType": "refObject",
        "properties": {
            "order_item_id": {"dataType":"string","required":true},
            "listing_id": {"dataType":"string","required":true},
            "listing_title": {"dataType":"string","required":true},
            "listing_photo": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "variant": {"ref":"StockLotVariant","required":true},
            "quantity": {"dataType":"double","required":true},
            "quantity_allocated": {"dataType":"double","required":true},
            "allocations": {"dataType":"array","array":{"dataType":"refObject","ref":"OrderAllocation"},"required":true},
            "available_lots": {"dataType":"array","array":{"dataType":"refObject","ref":"OrderAllocationLot"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OrderAllocationsResponse": {
        "dataType": "refObject",
        "properties": {
            "order_id": {"dataType":"string","required":true},
            "order_status": {"dataType":"string","required":true},
            "allocation_mode": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["auto"]},{"dataType":"enum","enums":["manual"]},{"dataType":"enum","enums":["none"]}],"required":true},
            "editable": {"dataType":"boolean","required":true},
            "lines": {"dataType":"array","array":{"dataType":"refObject","ref":"OrderAllocationLine"},"required":true},
            "total_requested": {"dataType":"double","required":true},
            "total_allocated": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ManualOrderAllocationInput": {
        "dataType": "refObject",
        "properties": {
            "lot_id": {"dataType":"string","required":true},
            "quantity": {"dataType":"integer","required":true,"validators":{"minimum":{"value":0}}},
            "order_item_id": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ManualOrderAllocationRequest": {
        "dataType": "refObject",
        "properties": {
            "allocations": {"dataType":"array","array":{"dataType":"refObject","ref":"ManualOrderAllocationInput"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ReleaseOrderAllocationsRequest": {
        "dataType": "refObject",
        "properties": {
            "allocation_ids": {"dataType":"array","array":{"dataType":"string"}},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OnboardingStatusResponse": {
        "dataType": "refObject",
        "properties": {
            "completed": {"dataType":"boolean","required":true},
            "completedAt": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "steps": {"dataType":"nestedObjectLiteral","nestedProperties":{"dmRemindersEnabled":{"dataType":"boolean","required":true},"hasEmail":{"dataType":"boolean","required":true},"hasAvailability":{"dataType":"boolean","required":true},"hasDiscord":{"dataType":"boolean","required":true}},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Rating": {
        "dataType": "refObject",
        "properties": {
            "avg_rating": {"dataType":"double","required":true},
            "rating_count": {"dataType":"double","required":true},
            "streak": {"dataType":"double","required":true},
            "total_rating": {"dataType":"double","required":true},
            "total_orders": {"dataType":"double"},
            "response_rate": {"dataType":"double"},
            "total_assignments": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BadgeMetadata": {
        "dataType": "refObject",
        "properties": {
            "avg_rating": {"dataType":"double","required":true},
            "rating_count": {"dataType":"double","required":true},
            "rating_streak": {"dataType":"double","required":true},
            "total_orders": {"dataType":"double","required":true},
            "fulfilled_orders": {"dataType":"double","required":true},
            "total_assignments": {"dataType":"double","required":true},
            "response_rate": {"dataType":"double","required":true},
            "total_rating": {"dataType":"double","required":true},
            "orders_last_30_days": {"dataType":"double","required":true},
            "orders_last_90_days": {"dataType":"double","required":true},
            "avg_completion_time_hours": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "account_age_months": {"dataType":"double","required":true},
            "account_created_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "donor_duration_months": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "calculated_at": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BadgeData": {
        "dataType": "refObject",
        "properties": {
            "badge_ids": {"dataType":"array","array":{"dataType":"string"},"required":true},
            "metadata": {"ref":"BadgeMetadata"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MinimalUser": {
        "dataType": "refObject",
        "properties": {
            "username": {"dataType":"string","required":true},
            "avatar": {"dataType":"string","required":true},
            "display_name": {"dataType":"string","required":true},
            "rating": {"ref":"Rating","required":true},
            "badges": {"dataType":"union","subSchemas":[{"ref":"BadgeData"},{"dataType":"enum","enums":[null]}]},
            "in_game": {"dataType":"boolean"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MinimalContractor": {
        "dataType": "refObject",
        "properties": {
            "spectrum_id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "avatar": {"dataType":"string","required":true},
            "rating": {"ref":"Rating","required":true},
            "badges": {"dataType":"union","subSchemas":[{"ref":"BadgeData"},{"dataType":"enum","enums":[null]}]},
            "members_online": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OfferMarketListingV1": {
        "dataType": "refObject",
        "properties": {
            "listing_id": {"dataType":"string","required":true},
            "quantity": {"dataType":"double","required":true},
            "title": {"dataType":"string","required":true},
            "price": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OfferVariantItem": {
        "dataType": "refObject",
        "properties": {
            "variant_id": {"dataType":"string","required":true},
            "quantity": {"dataType":"double","required":true},
            "price_per_unit": {"dataType":"double","required":true},
            "attributes": {"ref":"VariantAttributes","required":true},
            "display_name": {"dataType":"string","required":true},
            "short_name": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OfferMarketListingV2": {
        "dataType": "refObject",
        "properties": {
            "listing_id": {"dataType":"string","required":true},
            "quantity": {"dataType":"double","required":true},
            "title": {"dataType":"string","required":true},
            "price": {"dataType":"double","required":true},
            "photo": {"dataType":"string"},
            "v2_variants": {"dataType":"array","array":{"dataType":"refObject","ref":"OfferVariantItem"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OfferV2": {
        "dataType": "refObject",
        "properties": {
            "offer_id": {"dataType":"string","required":true},
            "kind": {"dataType":"string","required":true},
            "cost": {"dataType":"double","required":true},
            "title": {"dataType":"string","required":true},
            "description": {"dataType":"string","required":true},
            "payment_type": {"dataType":"string","required":true},
            "status": {"dataType":"string","required":true},
            "created_at": {"dataType":"string","required":true},
            "collateral": {"dataType":"double"},
            "actor_username": {"dataType":"string","required":true},
            "market_listings": {"dataType":"array","array":{"dataType":"refObject","ref":"OfferMarketListingV1"},"required":true},
            "market_listings_v2": {"dataType":"array","array":{"dataType":"refObject","ref":"OfferMarketListingV2"},"required":true},
            "service": {"dataType":"union","subSchemas":[{"dataType":"nestedObjectLiteral","nestedProperties":{"title":{"dataType":"string","required":true},"service_id":{"dataType":"string","required":true}}},{"dataType":"enum","enums":[null]}]},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "DBAvailabilityEntry": {
        "dataType": "refObject",
        "properties": {
            "contractor_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "user_id": {"dataType":"string","required":true},
            "start": {"dataType":"double","required":true},
            "finish": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OfferAvailability": {
        "dataType": "refObject",
        "properties": {
            "customer": {"dataType":"union","subSchemas":[{"dataType":"array","array":{"dataType":"refObject","ref":"DBAvailabilityEntry"}},{"dataType":"enum","enums":[null]}],"required":true},
            "assigned": {"dataType":"union","subSchemas":[{"dataType":"array","array":{"dataType":"refObject","ref":"DBAvailabilityEntry"}},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OfferSessionV2": {
        "dataType": "refObject",
        "properties": {
            "session_id": {"dataType":"string","required":true},
            "status": {"dataType":"string","required":true},
            "created_at": {"dataType":"string","required":true},
            "order_id": {"dataType":"string"},
            "contract_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "discord_thread_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "discord_server_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "discord_invite": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "customer": {"ref":"MinimalUser","required":true},
            "assigned_to": {"dataType":"union","subSchemas":[{"ref":"MinimalUser"},{"dataType":"enum","enums":[null]}],"required":true},
            "contractor": {"dataType":"union","subSchemas":[{"ref":"MinimalContractor"},{"dataType":"enum","enums":[null]}],"required":true},
            "shop_slug": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "offers": {"dataType":"array","array":{"dataType":"refObject","ref":"OfferV2"},"required":true},
            "availability": {"dataType":"union","subSchemas":[{"ref":"OfferAvailability"},{"dataType":"enum","enums":[null]}]},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SearchOffersV2Response": {
        "dataType": "refObject",
        "properties": {
            "offers": {"dataType":"array","array":{"dataType":"refObject","ref":"OfferSessionV2"},"required":true},
            "total": {"dataType":"double","required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GetOfferSessionV2Response": {
        "dataType": "refObject",
        "properties": {
            "session_id": {"dataType":"string","required":true},
            "status": {"dataType":"string","required":true},
            "created_at": {"dataType":"string","required":true},
            "order_id": {"dataType":"string"},
            "contract_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "discord_thread_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "discord_server_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "discord_invite": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "customer": {"ref":"MinimalUser","required":true},
            "assigned_to": {"dataType":"union","subSchemas":[{"ref":"MinimalUser"},{"dataType":"enum","enums":[null]}],"required":true},
            "contractor": {"dataType":"union","subSchemas":[{"ref":"MinimalContractor"},{"dataType":"enum","enums":[null]}],"required":true},
            "shop_slug": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "offers": {"dataType":"array","array":{"dataType":"refObject","ref":"OfferV2"},"required":true},
            "availability": {"dataType":"union","subSchemas":[{"ref":"OfferAvailability"},{"dataType":"enum","enums":[null]}]},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "NotificationPreferenceScope": {
        "dataType": "refObject",
        "properties": {
            "contractor_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "name": {"dataType":"string","required":true},
            "spectrum_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "NotificationCategoryId": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["orders"]},{"dataType":"enum","enums":["order_messages"]},{"dataType":"enum","enums":["offers"]},{"dataType":"enum","enums":["offer_messages"]},{"dataType":"enum","enums":["market"]},{"dataType":"enum","enums":["reviews"]},{"dataType":"enum","enums":["watchlist"]},{"dataType":"enum","enums":["org"]},{"dataType":"enum","enums":["org_members"]},{"dataType":"enum","enums":["announcements"]},{"dataType":"enum","enums":["reminders"]},{"dataType":"enum","enums":["contracts"]},{"dataType":"enum","enums":["storefront"]},{"dataType":"enum","enums":["threads"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "NotificationChannelId": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["in_app"]},{"dataType":"enum","enums":["push"]},{"dataType":"enum","enums":["email"]},{"dataType":"enum","enums":["discord_dm"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "NotificationEventKey": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["order.created"]},{"dataType":"enum","enums":["order.assigned"]},{"dataType":"enum","enums":["order.status.not_started"]},{"dataType":"enum","enums":["order.status.in_progress"]},{"dataType":"enum","enums":["order.status.fulfilled"]},{"dataType":"enum","enums":["order.status.cancelled"]},{"dataType":"enum","enums":["order.message"]},{"dataType":"enum","enums":["order.review"]},{"dataType":"enum","enums":["order.review_revision_requested"]},{"dataType":"enum","enums":["offer.created"]},{"dataType":"enum","enums":["offer.countered"]},{"dataType":"enum","enums":["offer.message"]},{"dataType":"enum","enums":["market.bid"]},{"dataType":"enum","enums":["listing.expiring"]},{"dataType":"enum","enums":["listing.paused_by_wipe"]},{"dataType":"enum","enums":["org.invite"]},{"dataType":"enum","enums":["org.member_joined"]},{"dataType":"enum","enums":["admin.alert"]},{"dataType":"enum","enums":["reminder.unread_messages"]},{"dataType":"enum","enums":["watchlist.price_alert"]},{"dataType":"enum","enums":["buy_order.match"]},{"dataType":"enum","enums":["buy_order.filled"]},{"dataType":"enum","enums":["offer.accepted"]},{"dataType":"enum","enums":["offer.rejected"]},{"dataType":"enum","enums":["contract.public_created"]},{"dataType":"enum","enums":["contract.offer_received"]},{"dataType":"enum","enums":["storefront.enquiry_accepted"]},{"dataType":"enum","enums":["storefront.enquiry_declined"]},{"dataType":"enum","enums":["reminder.offer_pending"]},{"dataType":"enum","enums":["reminder.offer_pending_final"]},{"dataType":"enum","enums":["reminder.offer_waiting_buyer"]},{"dataType":"enum","enums":["order.thread_invite"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "NotificationPreferenceCell": {
        "dataType": "refObject",
        "properties": {
            "channel": {"ref":"NotificationChannelId","required":true},
            "enabled": {"dataType":"boolean","required":true},
            "locked": {"dataType":"boolean","required":true},
            "reason": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["always_on"]},{"dataType":"enum","enums":["discord_not_linked"]},{"dataType":"enum","enums":["personal_only"]},{"dataType":"enum","enums":["coming_soon"]}]},
            "default": {"dataType":"boolean","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "NotificationPreferenceEvent": {
        "dataType": "refObject",
        "properties": {
            "event": {"ref":"NotificationEventKey","required":true},
            "cells": {"dataType":"array","array":{"dataType":"refObject","ref":"NotificationPreferenceCell"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "NotificationPreferenceCategory": {
        "dataType": "refObject",
        "properties": {
            "category": {"ref":"NotificationCategoryId","required":true},
            "cells": {"dataType":"array","array":{"dataType":"nestedObjectLiteral","nestedProperties":{"locked":{"dataType":"boolean","required":true},"state":{"dataType":"union","subSchemas":[{"dataType":"enum","enums":["on"]},{"dataType":"enum","enums":["off"]},{"dataType":"enum","enums":["mixed"]}],"required":true},"channel":{"ref":"NotificationChannelId","required":true}}},"required":true},
            "events": {"dataType":"array","array":{"dataType":"refObject","ref":"NotificationPreferenceEvent"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "NotificationOrgMute": {
        "dataType": "refObject",
        "properties": {
            "muted": {"dataType":"boolean","required":true},
            "until": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "NotificationPreferencesResponse": {
        "dataType": "refObject",
        "properties": {
            "contractor_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "scopes": {"dataType":"array","array":{"dataType":"refObject","ref":"NotificationPreferenceScope"},"required":true},
            "categories": {"dataType":"array","array":{"dataType":"refObject","ref":"NotificationPreferenceCategory"},"required":true},
            "mute": {"ref":"NotificationOrgMute"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "NotificationPreferenceUpdate": {
        "dataType": "refObject",
        "properties": {
            "category": {"ref":"NotificationCategoryId"},
            "event": {"ref":"NotificationEventKey"},
            "channel": {"ref":"NotificationChannelId","required":true},
            "enabled": {"dataType":"boolean","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdateNotificationPreferencesRequest": {
        "dataType": "refObject",
        "properties": {
            "contractor_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "updates": {"dataType":"array","array":{"dataType":"refObject","ref":"NotificationPreferenceUpdate"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdateNotificationOrgMuteRequest": {
        "dataType": "refObject",
        "properties": {
            "contractor_id": {"dataType":"string","required":true},
            "muted": {"dataType":"boolean","required":true},
            "until": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "DiscordReachabilityResponse": {
        "dataType": "refObject",
        "properties": {
            "discord_linked": {"dataType":"boolean","required":true},
            "dm_reachable": {"dataType":"boolean","required":true},
            "shares_server": {"dataType":"boolean","required":true},
            "user_installed": {"dataType":"boolean","required":true},
            "user_install_available": {"dataType":"boolean","required":true},
            "user_install_url": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MfaFactorSummary": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "type": {"dataType":"string","required":true},
            "label": {"dataType":"string","required":true},
            "created_at": {"dataType":"string","required":true},
            "last_used_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MfaStatusResponse": {
        "dataType": "refObject",
        "properties": {
            "enforcement": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["enforce"]},{"dataType":"enum","enums":["off"]},{"dataType":"enum","enums":["unconfigured"]}],"required":true},
            "required": {"dataType":"boolean","required":true},
            "enrolled": {"dataType":"boolean","required":true},
            "factors": {"dataType":"array","array":{"dataType":"refObject","ref":"MfaFactorSummary"},"required":true},
            "recovery_codes_remaining": {"dataType":"double","required":true},
            "elevated_until": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "stepup_until": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "admin_locked": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "TotpEnrollResponse": {
        "dataType": "refObject",
        "properties": {
            "factor_id": {"dataType":"string","required":true},
            "otpauth_uri": {"dataType":"string","required":true},
            "qr_data_url": {"dataType":"string","required":true},
            "manual_key": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "TotpEnrollRequest": {
        "dataType": "refObject",
        "properties": {
            "label": {"dataType":"string","validators":{"maxLength":{"value":60}}},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "RecoveryCodesResponse": {
        "dataType": "refObject",
        "properties": {
            "recovery_codes": {"dataType":"array","array":{"dataType":"string"},"required":true},
            "elevated_until": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "TotpConfirmRequest": {
        "dataType": "refObject",
        "properties": {
            "factor_id": {"dataType":"string","required":true},
            "code": {"dataType":"string","required":true,"validators":{"pattern":{"value":"^\\d{6}$"}}},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MfaVerifyResponse": {
        "dataType": "refObject",
        "properties": {
            "method": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["totp"]},{"dataType":"enum","enums":["recovery_code"]}],"required":true},
            "elevated_until": {"dataType":"string","required":true},
            "stepup_until": {"dataType":"string","required":true},
            "recovery_codes_remaining": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MfaVerifyRequest": {
        "dataType": "refObject",
        "properties": {
            "code": {"dataType":"string"},
            "recovery_code": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MfaReauthRequest": {
        "dataType": "refObject",
        "properties": {
            "code": {"dataType":"string"},
            "recovery_code": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MfaResetResponse": {
        "dataType": "refObject",
        "properties": {
            "factors": {"dataType":"double","required":true},
            "sessions": {"dataType":"double","required":true},
            "tokens": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MfaResetRequest": {
        "dataType": "refObject",
        "properties": {
            "reason": {"dataType":"string","required":true,"validators":{"minLength":{"value":3},"maxLength":{"value":500}}},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WipeRelistSummary": {
        "dataType": "refObject",
        "properties": {
            "wipe_id": {"dataType":"string","required":true},
            "ran_at": {"dataType":"string","required":true},
            "count": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WipeRelistResult": {
        "dataType": "refObject",
        "properties": {
            "relisted": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WipeRelistRequest": {
        "dataType": "refObject",
        "properties": {
            "wipe_id": {"dataType":"string","required":true},
            "shop_id": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StillSellingAction": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["keep"]},{"dataType":"enum","enums":["pause"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StillSellingActionListing": {
        "dataType": "refObject",
        "properties": {
            "title": {"dataType":"string","required":true},
            "status": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StillSellingActionPreview": {
        "dataType": "refObject",
        "properties": {
            "valid": {"dataType":"boolean","required":true},
            "reason": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["invalid"]},{"dataType":"enum","enums":["expired"]}]},
            "action": {"ref":"StillSellingAction"},
            "listings_total": {"dataType":"double","required":true},
            "listings_applicable": {"dataType":"double","required":true},
            "listings": {"dataType":"array","array":{"dataType":"refObject","ref":"StillSellingActionListing"},"required":true},
            "expires_at": {"dataType":"string"},
            "manage_path": {"dataType":"string"},
            "used_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "test": {"dataType":"boolean"},
            "feedback_submitted": {"dataType":"boolean"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StillSellingActionResult": {
        "dataType": "refObject",
        "properties": {
            "ok": {"dataType":"boolean","required":true},
            "reason": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["invalid"]},{"dataType":"enum","enums":["expired"]}]},
            "action": {"ref":"StillSellingAction"},
            "changed": {"dataType":"double","required":true},
            "listings_total": {"dataType":"double","required":true},
            "manage_path": {"dataType":"string"},
            "test": {"dataType":"boolean"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StillSellingFeedbackResult": {
        "dataType": "refObject",
        "properties": {
            "ok": {"dataType":"boolean","required":true},
            "reason": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["invalid"]},{"dataType":"enum","enums":["expired"]},{"dataType":"enum","enums":["already"]},{"dataType":"enum","enums":["empty"]},{"dataType":"enum","enums":["bad_request"]}]},
            "test": {"dataType":"boolean"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StillSellingPauseReason": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["not_playing"]},{"dataType":"enum","enums":["waiting_patch"]},{"dataType":"enum","enums":["not_enough_buyers"]},{"dataType":"enum","enums":["selling_elsewhere"]},{"dataType":"enum","enums":["too_much_work"]},{"dataType":"enum","enums":["about_sc_market"]},{"dataType":"enum","enums":["other"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StillSellingFeedbackRequest": {
        "dataType": "refObject",
        "properties": {
            "reasons": {"dataType":"array","array":{"dataType":"refAlias","ref":"StillSellingPauseReason"}},
            "about_sc_market": {"dataType":"string"},
            "other_text": {"dataType":"string"},
            "easier_text": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CreateListingResponse": {
        "dataType": "refObject",
        "properties": {
            "listing_id": {"dataType":"string","required":true},
            "shop_id": {"dataType":"string","required":true},
            "title": {"dataType":"string","required":true},
            "description": {"dataType":"string","required":true},
            "status": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["active"]},{"dataType":"enum","enums":["inactive"]},{"dataType":"enum","enums":["sold"]},{"dataType":"enum","enums":["expired"]},{"dataType":"enum","enums":["cancelled"]}],"required":true},
            "created_at": {"dataType":"string","required":true},
            "updated_at": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StockLotInput": {
        "dataType": "refObject",
        "properties": {
            "quantity": {"dataType":"double","required":true},
            "variant_attributes": {"ref":"VariantAttributes","required":true},
            "location_id": {"dataType":"string"},
            "price": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BulkDiscountTier": {
        "dataType": "refObject",
        "properties": {
            "min_quantity": {"dataType":"double","required":true},
            "discount_percent": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CreateListingRequest": {
        "dataType": "refObject",
        "properties": {
            "title": {"dataType":"string","required":true},
            "description": {"dataType":"string"},
            "game_item_id": {"dataType":"string"},
            "pricing_mode": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["unified"]},{"dataType":"enum","enums":["per_variant"]}],"required":true},
            "base_price": {"dataType":"double"},
            "lots": {"dataType":"array","array":{"dataType":"refObject","ref":"StockLotInput"},"required":true},
            "photo_resource_ids": {"dataType":"array","array":{"dataType":"string"}},
            "external_photo_urls": {"dataType":"array","array":{"dataType":"string"}},
            "pickup_method": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["delivery"]},{"dataType":"enum","enums":["pickup"]},{"dataType":"enum","enums":["any"]}]},
            "quantity_unit": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["unit"]},{"dataType":"enum","enums":["scu"]}]},
            "min_order_quantity": {"dataType":"double"},
            "max_order_quantity": {"dataType":"double"},
            "min_order_value": {"dataType":"double"},
            "max_order_value": {"dataType":"double"},
            "bulk_discount_tiers": {"dataType":"array","array":{"dataType":"refObject","ref":"BulkDiscountTier"}},
            "shop_id": {"dataType":"string","required":true},
            "sale_type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["fixed"]},{"dataType":"enum","enums":["auction"]},{"dataType":"enum","enums":["negotiable"]}]},
            "auction_details": {"dataType":"nestedObjectLiteral","nestedProperties":{"reserve_price":{"dataType":"double"},"buyout_price":{"dataType":"double"},"min_bid_increment":{"dataType":"double","required":true},"end_time":{"dataType":"string","required":true}}},
            "status": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["active"]},{"dataType":"enum","enums":["inactive"]}]},
            "visibility": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["public"]},{"dataType":"enum","enums":["private"]}]},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ListingSearchResult": {
        "dataType": "refObject",
        "properties": {
            "listing_id": {"dataType":"string","required":true},
            "title": {"dataType":"string","required":true},
            "shop_id": {"dataType":"string","required":true},
            "shop_name": {"dataType":"string","required":true},
            "shop_slug": {"dataType":"string","required":true},
            "shop_logo": {"dataType":"string"},
            "shop_rating": {"dataType":"double","required":true},
            "shop_rating_count": {"dataType":"double","required":true},
            "shop_badge_ids": {"dataType":"array","array":{"dataType":"string"},"required":true},
            "shop_languages": {"dataType":"array","array":{"dataType":"string"},"required":true},
            "shop_activity": {"ref":"SellerActivity"},
            "price_min": {"dataType":"double","required":true},
            "price_max": {"dataType":"double","required":true},
            "quantity_available": {"dataType":"double","required":true},
            "quality_tier_min": {"dataType":"double"},
            "quality_tier_max": {"dataType":"double"},
            "quality_value_min": {"dataType":"double"},
            "quality_value_max": {"dataType":"double"},
            "variant_count": {"dataType":"double","required":true},
            "created_at": {"dataType":"string","required":true},
            "updated_at": {"dataType":"string","required":true},
            "game_item_id": {"dataType":"string","required":true},
            "game_item_name": {"dataType":"string","required":true},
            "game_item_type": {"dataType":"string","required":true},
            "photo": {"dataType":"string"},
            "pickup_method": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["delivery"]},{"dataType":"enum","enums":["pickup"]},{"dataType":"enum","enums":["any"]},{"dataType":"enum","enums":[null]}]},
            "quantity_unit": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["unit"]},{"dataType":"enum","enums":["scu"]}],"required":true},
            "has_bulk_discount": {"dataType":"boolean"},
            "visibility": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["public"]},{"dataType":"enum","enums":["private"]},{"dataType":"enum","enums":["unlisted"]}]},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SearchItemSummary": {
        "dataType": "refObject",
        "properties": {
            "game_item_id": {"dataType":"string","required":true},
            "listing_count": {"dataType":"double","required":true},
            "seller_count": {"dataType":"double","required":true},
            "quantity_available": {"dataType":"double","required":true},
            "price_min": {"dataType":"double","required":true},
            "price_max": {"dataType":"double","required":true},
            "quality_tier_min": {"dataType":"double"},
            "quality_tier_max": {"dataType":"double"},
            "quality_value_min": {"dataType":"double"},
            "quality_value_max": {"dataType":"double"},
            "has_bulk_discount": {"dataType":"boolean","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SearchListingsResponse": {
        "dataType": "refObject",
        "properties": {
            "listings": {"dataType":"array","array":{"dataType":"refObject","ref":"ListingSearchResult"},"required":true},
            "total": {"dataType":"double","required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
            "item_summaries": {"dataType":"array","array":{"dataType":"refObject","ref":"SearchItemSummary"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MyListingItem": {
        "dataType": "refObject",
        "properties": {
            "listing_id": {"dataType":"string","required":true},
            "title": {"dataType":"string","required":true},
            "status": {"dataType":"string","required":true},
            "created_at": {"dataType":"string","required":true},
            "updated_at": {"dataType":"string","required":true},
            "variant_count": {"dataType":"double","required":true},
            "quantity_available": {"dataType":"double","required":true},
            "price_min": {"dataType":"double","required":true},
            "price_max": {"dataType":"double","required":true},
            "quality_tier_min": {"dataType":"double"},
            "quality_tier_max": {"dataType":"double"},
            "photo": {"dataType":"string"},
            "expires_at": {"dataType":"string"},
            "visibility": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["public"]},{"dataType":"enum","enums":["private"]}]},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GetMyListingsResponse": {
        "dataType": "refObject",
        "properties": {
            "listings": {"dataType":"array","array":{"dataType":"refObject","ref":"MyListingItem"},"required":true},
            "total": {"dataType":"double","required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "InventoryMaterial": {
        "dataType": "refObject",
        "properties": {
            "game_item_id": {"dataType":"string","required":true},
            "game_item_name": {"dataType":"string","required":true},
            "game_item_type": {"dataType":"string"},
            "game_item_icon": {"dataType":"string"},
            "total_quantity": {"dataType":"double","required":true},
            "avg_quality_value": {"dataType":"double"},
            "max_quality_value": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "InventorySummaryResponse": {
        "dataType": "refObject",
        "properties": {
            "materials": {"dataType":"array","array":{"dataType":"refObject","ref":"InventoryMaterial"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ListingDetail": {
        "dataType": "refObject",
        "properties": {
            "listing_id": {"dataType":"string","required":true},
            "shop_id": {"dataType":"string","required":true},
            "title": {"dataType":"string","required":true},
            "description": {"dataType":"string","required":true},
            "status": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["active"]},{"dataType":"enum","enums":["inactive"]},{"dataType":"enum","enums":["sold"]},{"dataType":"enum","enums":["expired"]},{"dataType":"enum","enums":["cancelled"]}],"required":true},
            "visibility": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["public"]},{"dataType":"enum","enums":["private"]},{"dataType":"enum","enums":["unlisted"]}],"required":true},
            "sale_type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["fixed"]},{"dataType":"enum","enums":["auction"]},{"dataType":"enum","enums":["negotiable"]}],"required":true},
            "listing_type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["single"]},{"dataType":"enum","enums":["bundle"]},{"dataType":"enum","enums":["bulk"]}],"required":true},
            "created_at": {"dataType":"string","required":true},
            "updated_at": {"dataType":"string","required":true},
            "expires_at": {"dataType":"string"},
            "photos": {"dataType":"array","array":{"dataType":"string"}},
            "pickup_method": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["delivery"]},{"dataType":"enum","enums":["pickup"]},{"dataType":"enum","enums":["any"]},{"dataType":"enum","enums":[null]}]},
            "quantity_unit": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["unit"]},{"dataType":"enum","enums":["scu"]}],"required":true},
            "min_order_quantity": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}]},
            "max_order_quantity": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}]},
            "min_order_value": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}]},
            "max_order_value": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}]},
            "view_count": {"dataType":"double"},
            "in_carts": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SellerInfo": {
        "dataType": "refObject",
        "properties": {
            "shop_id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "slug": {"dataType":"string","required":true},
            "owner_spectrum_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "rating": {"dataType":"double","required":true},
            "logo_url": {"dataType":"string"},
            "languages": {"dataType":"array","array":{"dataType":"string"},"required":true},
            "activity": {"ref":"SellerActivity"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GameItemInfo": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "type": {"dataType":"string","required":true},
            "image_url": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "VariantDetail": {
        "dataType": "refObject",
        "properties": {
            "variant_id": {"dataType":"string","required":true},
            "attributes": {"ref":"VariantAttributes","required":true},
            "display_name": {"dataType":"string","required":true},
            "short_name": {"dataType":"string","required":true},
            "quantity": {"dataType":"double","required":true},
            "price": {"dataType":"double","required":true},
            "locations": {"dataType":"array","array":{"dataType":"string"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ListingItemDetail": {
        "dataType": "refObject",
        "properties": {
            "item_id": {"dataType":"string","required":true},
            "game_item": {"ref":"GameItemInfo","required":true},
            "pricing_mode": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["unified"]},{"dataType":"enum","enums":["per_variant"]}],"required":true},
            "base_price": {"dataType":"double"},
            "variants": {"dataType":"array","array":{"dataType":"refObject","ref":"VariantDetail"},"required":true},
            "bulk_discount_tiers": {"dataType":"union","subSchemas":[{"dataType":"array","array":{"dataType":"refObject","ref":"BulkDiscountTier"}},{"dataType":"enum","enums":[null]}]},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GetListingDetailResponse": {
        "dataType": "refObject",
        "properties": {
            "listing": {"ref":"ListingDetail","required":true},
            "seller": {"ref":"SellerInfo","required":true},
            "items": {"dataType":"array","array":{"dataType":"refObject","ref":"ListingItemDetail"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "VariantPriceUpdate": {
        "dataType": "refObject",
        "properties": {
            "variant_id": {"dataType":"string","required":true},
            "price": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "LotUpdate": {
        "dataType": "refObject",
        "properties": {
            "lot_id": {"dataType":"string","required":true},
            "quantity_total": {"dataType":"double"},
            "listed": {"dataType":"boolean"},
            "location_id": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdateListingRequest": {
        "dataType": "refObject",
        "properties": {
            "title": {"dataType":"string"},
            "status": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["active"]},{"dataType":"enum","enums":["inactive"]},{"dataType":"enum","enums":["sold"]},{"dataType":"enum","enums":["expired"]},{"dataType":"enum","enums":["cancelled"]}]},
            "description": {"dataType":"string"},
            "base_price": {"dataType":"double"},
            "variant_prices": {"dataType":"array","array":{"dataType":"refObject","ref":"VariantPriceUpdate"}},
            "lot_updates": {"dataType":"array","array":{"dataType":"refObject","ref":"LotUpdate"}},
            "pickup_method": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["delivery"]},{"dataType":"enum","enums":["pickup"]},{"dataType":"enum","enums":["any"]},{"dataType":"enum","enums":[null]}]},
            "photos": {"dataType":"array","array":{"dataType":"string"}},
            "quantity_unit": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["unit"]},{"dataType":"enum","enums":["scu"]}]},
            "min_order_quantity": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}]},
            "max_order_quantity": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}]},
            "min_order_value": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}]},
            "max_order_value": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}]},
            "bulk_discount_tiers": {"dataType":"array","array":{"dataType":"refObject","ref":"BulkDiscountTier"}},
            "photo_resource_ids": {"dataType":"array","array":{"dataType":"string"}},
            "external_photo_urls": {"dataType":"array","array":{"dataType":"string"}},
            "visibility": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["public"]},{"dataType":"enum","enums":["private"]}]},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UexImportSkipReason": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["no_price"]},{"dataType":"enum","enums":["invalid_price"]},{"dataType":"enum","enums":["invalid_title"]},{"dataType":"enum","enums":["invalid_description"]},{"dataType":"enum","enums":["invalid_quantity"]},{"dataType":"enum","enums":["failed"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UexImportPreviewItem": {
        "dataType": "refObject",
        "properties": {
            "title": {"dataType":"string","required":true},
            "price": {"dataType":"double","required":true},
            "quantity": {"dataType":"double","required":true},
            "quality": {"dataType":"double"},
            "source": {"dataType":"string"},
            "skip_reason": {"ref":"UexImportSkipReason"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UexImportItemResult": {
        "dataType": "refObject",
        "properties": {
            "index": {"dataType":"double","required":true},
            "title": {"dataType":"string","required":true},
            "status": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["imported"]},{"dataType":"enum","enums":["skipped"]}],"required":true},
            "reason": {"ref":"UexImportSkipReason"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UexImportResponse": {
        "dataType": "refObject",
        "properties": {
            "preview": {"dataType":"array","array":{"dataType":"refObject","ref":"UexImportPreviewItem"}},
            "imported": {"dataType":"double"},
            "skipped": {"dataType":"double"},
            "total": {"dataType":"double"},
            "results": {"dataType":"array","array":{"dataType":"refObject","ref":"UexImportItemResult"}},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "InventoryLotDetail": {
        "dataType": "refObject",
        "properties": {
            "lot_id": {"dataType":"string","required":true},
            "owner_id": {"dataType":"string","required":true},
            "game_item_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "game_item_name": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "game_item_image": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "variant_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "variant_display_name": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "listing_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "listing_title": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "listing_photo": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "quantity_total": {"dataType":"double","required":true},
            "location_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "location_name": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "listed": {"dataType":"boolean","required":true},
            "notes": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "created_at": {"dataType":"string","required":true},
            "updated_at": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "InventoryResponse": {
        "dataType": "refObject",
        "properties": {
            "lots": {"dataType":"array","array":{"dataType":"refObject","ref":"InventoryLotDetail"},"required":true},
            "total": {"dataType":"double","required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CreateInventoryLotRequest": {
        "dataType": "refObject",
        "properties": {
            "game_item_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "variant_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "quantity": {"dataType":"double","required":true},
            "location_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "notes": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "LinkToListingRequest": {
        "dataType": "refObject",
        "properties": {
            "listing_id": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ScmdbIngestResponse": {
        "dataType": "refObject",
        "properties": {
            "ok": {"dataType":"boolean","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ScmdbStatusResponse": {
        "dataType": "refObject",
        "properties": {
            "is_connected": {"dataType":"boolean","required":true},
            "ingest_url": {"dataType":"enum","enums":[null],"required":true},
            "token_hint": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "last_event_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "created_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ScmdbConnectResponse": {
        "dataType": "refObject",
        "properties": {
            "ingest_url": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ImportSource": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["cstone-items"]},{"dataType":"enum","enums":["uex-items"]},{"dataType":"enum","enums":["uex-attributes"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "JobStatus": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["running"]},{"dataType":"enum","enums":["completed"]},{"dataType":"enum","enums":["failed"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Record_string.unknown_": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{},"additionalProperties":{"dataType":"any"},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ImportJob": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "source": {"ref":"ImportSource","required":true},
            "status": {"ref":"JobStatus","required":true},
            "startedAt": {"dataType":"string","required":true},
            "completedAt": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "result": {"dataType":"union","subSchemas":[{"ref":"Record_string.unknown_"},{"dataType":"enum","enums":[null]}],"required":true},
            "error": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ImageUploadResponse": {
        "dataType": "refObject",
        "properties": {
            "resource_id": {"dataType":"string","required":true},
            "url": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "DismissedHintsResponse": {
        "dataType": "refObject",
        "properties": {
            "hint_keys": {"dataType":"array","array":{"dataType":"string"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ClearDismissedHintsResponse": {
        "dataType": "refObject",
        "properties": {
            "cleared": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "DismissedHint": {
        "dataType": "refObject",
        "properties": {
            "hint_key": {"dataType":"string","required":true},
            "dismissed_at": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "HealthResponse": {
        "dataType": "refObject",
        "properties": {
            "status": {"dataType":"string","required":true},
            "version": {"dataType":"string","required":true},
            "timestamp": {"dataType":"string","required":true},
            "admin_mfa": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["enforce"]},{"dataType":"enum","enums":["off"]},{"dataType":"enum","enums":["unconfigured"]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GameItemSearchResult": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "type": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GameItemMarketPrice": {
        "dataType": "refObject",
        "properties": {
            "game_item_id": {"dataType":"string","required":true},
            "lowest_price": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "seller_count": {"dataType":"double","required":true},
            "listing_count": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GetGameItemMarketPricesResponse": {
        "dataType": "refObject",
        "properties": {
            "items": {"dataType":"array","array":{"dataType":"refObject","ref":"GameItemMarketPrice"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "PublicFeedLicense": {
        "dataType": "refObject",
        "properties": {
            "license": {"dataType":"string","required":true},
            "url": {"dataType":"string","required":true},
            "attribution": {"dataType":"string","required":true},
            "notice": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "PublicFeedInfo": {
        "dataType": "refObject",
        "properties": {
            "dataset": {"dataType":"string","required":true},
            "version": {"dataType":"double","required":true},
            "terms": {"dataType":"string","required":true},
            "license": {"ref":"PublicFeedLicense","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "PriceOracleItemRef": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "slug": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "type": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "PriceOracleCurrent": {
        "dataType": "refObject",
        "properties": {
            "ask_count": {"dataType":"double","required":true},
            "seller_count": {"dataType":"double","required":true},
            "quantity_available": {"dataType":"double","required":true},
            "lowest_ask": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "median_ask": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "highest_ask": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "outliers_excluded": {"dataType":"double","required":true},
            "confidence": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["none"]},{"dataType":"enum","enums":["low"]},{"dataType":"enum","enums":["medium"]},{"dataType":"enum","enums":["high"]}],"required":true},
            "sample_note": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "PriceOracleDailyPoint": {
        "dataType": "refObject",
        "properties": {
            "date": {"dataType":"string","required":true},
            "median_ask": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "lowest_ask": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "ask_count": {"dataType":"double","required":true},
            "seller_count": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "PriceOracleTrend": {
        "dataType": "refObject",
        "properties": {
            "days_with_data": {"dataType":"double","required":true},
            "median_30d": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "change_pct": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "daily": {"dataType":"array","array":{"dataType":"refObject","ref":"PriceOracleDailyPoint"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "PriceOracleSales": {
        "dataType": "refObject",
        "properties": {
            "count": {"dataType":"double","required":true},
            "median_price": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "PriceOracleRules": {
        "dataType": "refObject",
        "properties": {
            "min_listing_age_hours": {"dataType":"double","required":true},
            "placeholder_price_max": {"dataType":"double","required":true},
            "min_sellers_for_trim": {"dataType":"double","required":true},
            "iqr_multiplier": {"dataType":"double","required":true},
            "min_sellers_for_median": {"dataType":"double","required":true},
            "min_sellers_for_high_confidence": {"dataType":"double","required":true},
            "min_days_for_trend": {"dataType":"double","required":true},
            "trend_window_days": {"dataType":"double","required":true},
            "min_sales_for_median": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "PriceOracleMethodology": {
        "dataType": "refObject",
        "properties": {
            "text": {"dataType":"string","required":true},
            "rules": {"ref":"PriceOracleRules","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "PriceOracleLinks": {
        "dataType": "refObject",
        "properties": {
            "page": {"dataType":"string","required":true},
            "json": {"dataType":"string","required":true},
            "index": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "PriceOracleItem": {
        "dataType": "refObject",
        "properties": {
            "feed": {"ref":"PublicFeedInfo","required":true},
            "item": {"ref":"PriceOracleItemRef","required":true},
            "currency": {"dataType":"enum","enums":["aUEC"],"required":true},
            "unit_note": {"dataType":"string","required":true},
            "as_of": {"dataType":"string","required":true},
            "current": {"ref":"PriceOracleCurrent","required":true},
            "trend_30d": {"ref":"PriceOracleTrend","required":true},
            "sales_30d": {"ref":"PriceOracleSales","required":true},
            "summary": {"dataType":"string","required":true},
            "methodology": {"ref":"PriceOracleMethodology","required":true},
            "attribution": {"dataType":"string","required":true},
            "links": {"ref":"PriceOracleLinks","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ItemAcquisitionListing": {
        "dataType": "refObject",
        "properties": {
            "listing_id": {"dataType":"string","required":true},
            "slug": {"dataType":"string","required":true},
            "title": {"dataType":"string","required":true},
            "price": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "quantity_available": {"dataType":"double","required":true},
            "sale_type": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ItemAcquisitionListings": {
        "dataType": "refObject",
        "properties": {
            "count": {"dataType":"double","required":true},
            "seller_count": {"dataType":"double","required":true},
            "quantity_available": {"dataType":"double","required":true},
            "lowest_ask": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "page": {"dataType":"string","required":true},
            "top": {"dataType":"array","array":{"dataType":"refObject","ref":"ItemAcquisitionListing"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ItemAcquisitionFreshness": {
        "dataType": "refObject",
        "properties": {
            "as_of": {"dataType":"string","required":true},
            "game_version": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "game_data_updated_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "price_snapshot_date": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ItemAcquisitionPrice": {
        "dataType": "refObject",
        "properties": {
            "currency": {"dataType":"enum","enums":["aUEC"],"required":true},
            "unit_note": {"dataType":"string","required":true},
            "current": {"ref":"PriceOracleCurrent","required":true},
            "trend_30d": {"ref":"PriceOracleTrend","required":true},
            "sales_30d": {"ref":"PriceOracleSales","required":true},
            "summary": {"dataType":"string","required":true},
            "links": {"ref":"PriceOracleLinks","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ItemAcquisitionMission": {
        "dataType": "refObject",
        "properties": {
            "mission_id": {"dataType":"string","required":true},
            "mission_code": {"dataType":"string","required":true},
            "mission_name": {"dataType":"string","required":true},
            "reward_kind": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["item"]},{"dataType":"enum","enums":["blueprint"]}],"required":true},
            "blueprint_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "drop_probability": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "is_guaranteed": {"dataType":"union","subSchemas":[{"dataType":"boolean"},{"dataType":"enum","enums":[null]}],"required":true},
            "category": {"dataType":"string","required":true},
            "mission_giver_org": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "faction": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "star_system": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "legal_status": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["LEGAL"]},{"dataType":"enum","enums":["ILLEGAL"]},{"dataType":"enum","enums":[null]}],"required":true},
            "credit_reward_max": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "associated_event": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ItemAcquisitionMissions": {
        "dataType": "refObject",
        "properties": {
            "total": {"dataType":"double","required":true},
            "top": {"dataType":"array","array":{"dataType":"refObject","ref":"ItemAcquisitionMission"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ItemAcquisitionIngredient": {
        "dataType": "refObject",
        "properties": {
            "game_item_id": {"dataType":"string","required":true},
            "slug": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "quantity": {"dataType":"double","required":true},
            "quantity_scu": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "min_quality": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "slot_display_name": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ItemAcquisitionBlueprint": {
        "dataType": "refObject",
        "properties": {
            "blueprint_id": {"dataType":"string","required":true},
            "blueprint_code": {"dataType":"string","required":true},
            "blueprint_name": {"dataType":"string","required":true},
            "output_quantity": {"dataType":"double","required":true},
            "tier": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "rarity": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "crafting_station_type": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "crafting_time_seconds": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "mission_count": {"dataType":"double","required":true},
            "ingredients": {"dataType":"array","array":{"dataType":"refObject","ref":"ItemAcquisitionIngredient"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ItemAcquisitionBlueprints": {
        "dataType": "refObject",
        "properties": {
            "total": {"dataType":"double","required":true},
            "items": {"dataType":"array","array":{"dataType":"refObject","ref":"ItemAcquisitionBlueprint"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ItemAcquisitionShop": {
        "dataType": "refObject",
        "properties": {
            "name": {"dataType":"string","required":true},
            "location": {"dataType":"string","required":true},
            "buy_price": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "sell_price": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ItemAcquisitionShops": {
        "dataType": "refObject",
        "properties": {
            "total": {"dataType":"double","required":true},
            "shops": {"dataType":"array","array":{"dataType":"refObject","ref":"ItemAcquisitionShop"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ItemAcquisitionResource": {
        "dataType": "refObject",
        "properties": {
            "can_be_mined": {"dataType":"boolean","required":true},
            "can_be_purchased": {"dataType":"boolean","required":true},
            "can_be_salvaged": {"dataType":"boolean","required":true},
            "can_be_looted": {"dataType":"boolean","required":true},
            "mining_locations": {"dataType":"union","subSchemas":[{"dataType":"nestedObjectLiteral","nestedProperties":{},"additionalProperties":{"dataType":"array","array":{"dataType":"string"}}},{"dataType":"enum","enums":[null]}],"required":true},
            "purchase_locations": {"dataType":"union","subSchemas":[{"dataType":"nestedObjectLiteral","nestedProperties":{},"additionalProperties":{"dataType":"array","array":{"dataType":"string"}}},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ItemAcquisitionLinks": {
        "dataType": "refObject",
        "properties": {
            "wiki": {"dataType":"string","required":true},
            "market": {"dataType":"string","required":true},
            "json": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ItemAcquisitionDocument": {
        "dataType": "refObject",
        "properties": {
            "feed": {"ref":"PublicFeedInfo","required":true},
            "item": {"ref":"PriceOracleItemRef","required":true},
            "as_of": {"dataType":"string","required":true},
            "freshness": {"ref":"ItemAcquisitionFreshness","required":true},
            "price": {"ref":"ItemAcquisitionPrice","required":true},
            "missions": {"ref":"ItemAcquisitionMissions","required":true},
            "blueprints": {"ref":"ItemAcquisitionBlueprints","required":true},
            "in_game_shops": {"ref":"ItemAcquisitionShops","required":true},
            "resource": {"dataType":"union","subSchemas":[{"ref":"ItemAcquisitionResource"},{"dataType":"enum","enums":[null]}],"required":true},
            "attribution": {"dataType":"string","required":true},
            "links": {"ref":"ItemAcquisitionLinks","required":true},
            "listings": {"ref":"ItemAcquisitionListings","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GameItemCategory": {
        "dataType": "refObject",
        "properties": {
            "category": {"dataType":"string","required":true},
            "game_item_categories": {"dataType":"string","required":true},
            "subcategory": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GameItemMetadata": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "type": {"dataType":"string","required":true},
            "image_url": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GameItemQualityDistribution": {
        "dataType": "refObject",
        "properties": {
            "quality_tier": {"dataType":"double","required":true},
            "quantity_available": {"dataType":"double","required":true},
            "price_min": {"dataType":"double","required":true},
            "price_max": {"dataType":"double","required":true},
            "price_avg": {"dataType":"double","required":true},
            "shop_count": {"dataType":"double","required":true},
            "listing_count": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GameItemListingResult": {
        "dataType": "refObject",
        "properties": {
            "listing_id": {"dataType":"string","required":true},
            "variant_id": {"dataType":"string","required":true},
            "title": {"dataType":"string","required":true},
            "shop_id": {"dataType":"string","required":true},
            "shop_name": {"dataType":"string","required":true},
            "shop_rating": {"dataType":"double","required":true},
            "shop_rating_count": {"dataType":"double","required":true},
            "shop_badge_ids": {"dataType":"array","array":{"dataType":"string"},"required":true},
            "shop_slug": {"dataType":"string","required":true},
            "price": {"dataType":"double","required":true},
            "quantity_available": {"dataType":"double","required":true},
            "quality_tier": {"dataType":"double"},
            "quality_value": {"dataType":"double"},
            "variant_display_name": {"dataType":"string"},
            "variant_short_name": {"dataType":"string"},
            "created_at": {"dataType":"string","required":true},
            "updated_at": {"dataType":"string","required":true},
            "photo": {"dataType":"string"},
            "shop_activity": {"ref":"SellerActivity"},
            "has_bulk_discount": {"dataType":"boolean","required":true},
            "visibility": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["public"]},{"dataType":"enum","enums":["private"]},{"dataType":"enum","enums":["unlisted"]}],"required":true},
            "quantity_unit": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["unit"]},{"dataType":"enum","enums":["scu"]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GetGameItemListingsResponse": {
        "dataType": "refObject",
        "properties": {
            "game_item": {"ref":"GameItemMetadata","required":true},
            "quality_distribution": {"dataType":"array","array":{"dataType":"refObject","ref":"GameItemQualityDistribution"},"required":true},
            "listings": {"dataType":"array","array":{"dataType":"refObject","ref":"GameItemListingResult"},"required":true},
            "total": {"dataType":"double","required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GameItemAggregate": {
        "dataType": "refObject",
        "properties": {
            "game_item_id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "type": {"dataType":"string","required":true},
            "image_url": {"dataType":"string"},
            "min_price": {"dataType":"double","required":true},
            "max_price": {"dataType":"double","required":true},
            "total_quantity": {"dataType":"double","required":true},
            "listing_count": {"dataType":"double","required":true},
            "shop_count": {"dataType":"double","required":true},
            "quality_tier_min": {"dataType":"double"},
            "quality_tier_max": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SearchGameItemAggregatesResponse": {
        "dataType": "refObject",
        "properties": {
            "items": {"dataType":"array","array":{"dataType":"refObject","ref":"GameItemAggregate"},"required":true},
            "total": {"dataType":"double","required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Wishlist": {
        "dataType": "refObject",
        "properties": {
            "wishlist_id": {"dataType":"string","required":true},
            "user_id": {"dataType":"string","required":true},
            "wishlist_name": {"dataType":"string","required":true},
            "wishlist_description": {"dataType":"string"},
            "is_public": {"dataType":"boolean","required":true},
            "share_token": {"dataType":"string"},
            "organization_id": {"dataType":"string"},
            "is_collaborative": {"dataType":"boolean","required":true},
            "created_at": {"dataType":"string","required":true},
            "updated_at": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ListWishlistsResponse": {
        "dataType": "refObject",
        "properties": {
            "wishlists": {"dataType":"array","array":{"dataType":"intersection","subSchemas":[{"ref":"Wishlist"},{"dataType":"nestedObjectLiteral","nestedProperties":{"progress_percentage":{"dataType":"double","required":true},"completed_items":{"dataType":"double","required":true},"item_count":{"dataType":"double","required":true}}}]},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CreateWishlistRequest": {
        "dataType": "refObject",
        "properties": {
            "wishlist_name": {"dataType":"string","required":true},
            "wishlist_description": {"dataType":"string"},
            "is_public": {"dataType":"boolean","required":true},
            "organization_id": {"dataType":"string"},
            "is_collaborative": {"dataType":"boolean","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AcquisitionMode": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["buy"]},{"dataType":"enum","enums":["craft"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WishlistItemWithDetails": {
        "dataType": "refObject",
        "properties": {
            "item_id": {"dataType":"string","required":true},
            "wishlist_id": {"dataType":"string","required":true},
            "game_item_id": {"dataType":"string","required":true},
            "desired_quantity": {"dataType":"double","required":true},
            "desired_quality_tier": {"dataType":"double"},
            "blueprint_id": {"dataType":"string"},
            "acquisition_mode": {"ref":"AcquisitionMode","required":true},
            "priority": {"dataType":"double","required":true},
            "notes": {"dataType":"string"},
            "is_acquired": {"dataType":"boolean","required":true},
            "acquired_quantity": {"dataType":"double","required":true},
            "created_at": {"dataType":"string","required":true},
            "updated_at": {"dataType":"string","required":true},
            "game_item_name": {"dataType":"string","required":true},
            "game_item_icon": {"dataType":"string"},
            "game_item_type": {"dataType":"string","required":true},
            "blueprint_name": {"dataType":"string"},
            "estimated_cost": {"dataType":"double"},
            "crafting_available": {"dataType":"boolean","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GetWishlistResponse": {
        "dataType": "refObject",
        "properties": {
            "wishlist": {"ref":"Wishlist","required":true},
            "items": {"dataType":"array","array":{"dataType":"refObject","ref":"WishlistItemWithDetails"},"required":true},
            "statistics": {"dataType":"nestedObjectLiteral","nestedProperties":{"total_estimated_cost":{"dataType":"double","required":true},"progress_percentage":{"dataType":"double","required":true},"completed_items":{"dataType":"double","required":true},"total_items":{"dataType":"double","required":true}},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdateWishlistRequest": {
        "dataType": "refObject",
        "properties": {
            "wishlist_name": {"dataType":"string"},
            "wishlist_description": {"dataType":"string"},
            "is_public": {"dataType":"boolean"},
            "is_collaborative": {"dataType":"boolean"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AddWishlistItemRequest": {
        "dataType": "refObject",
        "properties": {
            "game_item_id": {"dataType":"string","required":true},
            "desired_quantity": {"dataType":"double","required":true},
            "desired_quality_tier": {"dataType":"double"},
            "blueprint_id": {"dataType":"string"},
            "acquisition_mode": {"ref":"AcquisitionMode"},
            "priority": {"dataType":"double","required":true},
            "notes": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdateWishlistItemRequest": {
        "dataType": "refObject",
        "properties": {
            "desired_quantity": {"dataType":"double"},
            "desired_quality_tier": {"dataType":"double"},
            "priority": {"dataType":"double"},
            "notes": {"dataType":"string"},
            "acquisition_mode": {"ref":"AcquisitionMode"},
            "is_acquired": {"dataType":"boolean"},
            "acquired_quantity": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ShoppingListMaterial": {
        "dataType": "refObject",
        "properties": {
            "game_item_id": {"dataType":"string","required":true},
            "game_item_name": {"dataType":"string","required":true},
            "game_item_icon": {"dataType":"string"},
            "total_quantity_needed": {"dataType":"double","required":true},
            "desired_quality_tier": {"dataType":"double"},
            "user_inventory_quantity": {"dataType":"double","required":true},
            "quantity_to_acquire": {"dataType":"double","required":true},
            "estimated_unit_price": {"dataType":"double"},
            "estimated_total_cost": {"dataType":"double"},
            "acquisition_methods": {"dataType":"array","array":{"dataType":"string"},"required":true},
            "used_by_items": {"dataType":"array","array":{"dataType":"nestedObjectLiteral","nestedProperties":{"quantity_for_this_item":{"dataType":"double","required":true},"item_name":{"dataType":"string","required":true},"wishlist_item_id":{"dataType":"string","required":true}}},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ShoppingListResponse": {
        "dataType": "refObject",
        "properties": {
            "wishlist_id": {"dataType":"string","required":true},
            "wishlist_name": {"dataType":"string","required":true},
            "materials_needed": {"dataType":"array","array":{"dataType":"refObject","ref":"ShoppingListMaterial"},"required":true},
            "total_estimated_cost": {"dataType":"double","required":true},
            "materials_fully_stocked": {"dataType":"double","required":true},
            "materials_partially_stocked": {"dataType":"double","required":true},
            "materials_not_stocked": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WikiItemSearchResult": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "type": {"dataType":"string"},
            "sub_type": {"dataType":"string"},
            "size": {"dataType":"string"},
            "grade": {"dataType":"string"},
            "manufacturer": {"dataType":"string"},
            "manufacturer_name": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "manufacturer_code": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "image_url": {"dataType":"string"},
            "thumbnail_path": {"dataType":"string"},
            "display_type": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SearchWikiItemsResponse": {
        "dataType": "refObject",
        "properties": {
            "items": {"dataType":"array","array":{"dataType":"refObject","ref":"WikiItemSearchResult"},"required":true},
            "total": {"dataType":"double","required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Record_string.string_": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{},"additionalProperties":{"dataType":"string"},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BlueprintReference": {
        "dataType": "refObject",
        "properties": {
            "blueprint_id": {"dataType":"string","required":true},
            "blueprint_name": {"dataType":"string","required":true},
            "rarity": {"dataType":"string"},
            "tier": {"dataType":"double"},
            "crafting_time_seconds": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MissionRewardReference": {
        "dataType": "refObject",
        "properties": {
            "mission_id": {"dataType":"string","required":true},
            "mission_name": {"dataType":"string","required":true},
            "star_system": {"dataType":"string"},
            "drop_probability": {"dataType":"double","required":true},
            "blueprint_id": {"dataType":"string","required":true},
            "blueprint_name": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MarketStats": {
        "dataType": "refObject",
        "properties": {
            "listing_count": {"dataType":"double","required":true},
            "min_price": {"dataType":"double"},
            "max_price": {"dataType":"double"},
            "total_quantity": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WikiItemDetail": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "type": {"dataType":"string"},
            "sub_type": {"dataType":"string"},
            "size": {"dataType":"string"},
            "grade": {"dataType":"string"},
            "manufacturer": {"dataType":"string"},
            "manufacturer_name": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "image_url": {"dataType":"string"},
            "thumbnail_path": {"dataType":"string"},
            "display_type": {"dataType":"string"},
            "p4k_id": {"dataType":"string"},
            "p4k_file": {"dataType":"string"},
            "name_key": {"dataType":"string"},
            "attributes": {"ref":"Record_string.string_","required":true},
            "craftable_from": {"dataType":"array","array":{"dataType":"refObject","ref":"BlueprintReference"},"required":true},
            "rewarded_by": {"dataType":"array","array":{"dataType":"refObject","ref":"MissionRewardReference"},"required":true},
            "market_stats": {"ref":"MarketStats","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WikiItemShop": {
        "dataType": "refObject",
        "properties": {
            "shop_id": {"dataType":"string","required":true},
            "shop_name": {"dataType":"string","required":true},
            "shop_location": {"dataType":"string","required":true},
            "buy_price": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "sell_price": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WikiItemShopsResponse": {
        "dataType": "refObject",
        "properties": {
            "shops": {"dataType":"array","array":{"dataType":"refObject","ref":"WikiItemShop"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WikiCompareCategory": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["quantum-drive"]},{"dataType":"enum","enums":["shield"]},{"dataType":"enum","enums":["power-plant"]},{"dataType":"enum","enums":["cooler"]},{"dataType":"enum","enums":["radar"]},{"dataType":"enum","enums":["jump-drive"]},{"dataType":"enum","enums":["ship-weapon"]},{"dataType":"enum","enums":["missile"]},{"dataType":"enum","enums":["countermeasure"]},{"dataType":"enum","enums":["mining-head"]},{"dataType":"enum","enums":["fps-weapon"]},{"dataType":"enum","enums":["helmet"]},{"dataType":"enum","enums":["torso"]},{"dataType":"enum","enums":["arms"]},{"dataType":"enum","enums":["legs"]},{"dataType":"enum","enums":["undersuit"]},{"dataType":"enum","enums":["backpack"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WikiCompareColumn": {
        "dataType": "refObject",
        "properties": {
            "key": {"dataType":"string","required":true},
            "kind": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["number"]},{"dataType":"enum","enums":["text"]}],"required":true},
            "better": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["higher"]},{"dataType":"enum","enums":["lower"]},{"dataType":"enum","enums":[null]}],"required":true},
            "unit": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["s"]},{"dataType":"enum","enums":["m"]},{"dataType":"enum","enums":["m/s"]},{"dataType":"enum","enums":["rpm"]},{"dataType":"enum","enums":["°C"]},{"dataType":"enum","enums":["%"]},{"dataType":"enum","enums":["µSCU"]},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WikiCompareRow": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "size": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "grade": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "class": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "sub_type": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "manufacturer": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "manufacturer_code": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "image_url": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "thumbnail_path": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "stats": {"dataType":"nestedObjectLiteral","nestedProperties":{},"additionalProperties":{"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"string"}]},"required":true},
            "market": {"dataType":"union","subSchemas":[{"ref":"GameItemMarketPrice"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WikiCompareResponse": {
        "dataType": "refObject",
        "properties": {
            "category": {"ref":"WikiCompareCategory","required":true},
            "group": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["ship"]},{"dataType":"enum","enums":["fps"]}],"required":true},
            "columns": {"dataType":"array","array":{"dataType":"refObject","ref":"WikiCompareColumn"},"required":true},
            "items": {"dataType":"array","array":{"dataType":"refObject","ref":"WikiCompareRow"},"required":true},
            "as_of": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WikiShipSearchResult": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "ship_code": {"dataType":"string"},
            "manufacturer": {"dataType":"string"},
            "manufacturer_name": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "focus": {"dataType":"string"},
            "size": {"dataType":"string"},
            "image_url": {"dataType":"string"},
            "crew_size": {"dataType":"double"},
            "career": {"dataType":"string"},
            "role": {"dataType":"string"},
            "length_m": {"dataType":"double"},
            "width_m": {"dataType":"double"},
            "height_m": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WikiShipDetail": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "ship_code": {"dataType":"string"},
            "manufacturer": {"dataType":"string"},
            "manufacturer_name": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "focus": {"dataType":"string"},
            "size": {"dataType":"string"},
            "description": {"dataType":"string"},
            "movement_class": {"dataType":"string"},
            "image_url": {"dataType":"string"},
            "default_loadout": {"dataType":"string"},
            "attributes": {"ref":"Record_string.string_","required":true},
            "crew_size": {"dataType":"double"},
            "career": {"dataType":"string"},
            "role": {"dataType":"string"},
            "length_m": {"dataType":"double"},
            "width_m": {"dataType":"double"},
            "height_m": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WikiCommoditySearchResult": {
        "dataType": "refObject",
        "properties": {
            "resource_id": {"dataType":"string","required":true},
            "game_item_id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "resource_category": {"dataType":"string","required":true},
            "resource_subcategory": {"dataType":"string"},
            "can_be_mined": {"dataType":"boolean","required":true},
            "can_be_purchased": {"dataType":"boolean","required":true},
            "can_be_salvaged": {"dataType":"boolean","required":true},
            "can_be_looted": {"dataType":"boolean","required":true},
            "image_url": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WikiLocationNode": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "type": {"dataType":"string","required":true},
            "navIcon": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "description": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "parentId": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "jurisdiction": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "respawnType": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "size": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "qtArrivalRadius": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "qtObstructionRadius": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "amenities": {"dataType":"array","array":{"dataType":"string"},"required":true},
            "children": {"dataType":"array","array":{"dataType":"refObject","ref":"WikiLocationNode"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WikiManufacturerSearchResult": {
        "dataType": "refObject",
        "properties": {
            "manufacturer": {"dataType":"string","required":true},
            "display_name": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "item_count": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ManufacturerItem": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "type": {"dataType":"string"},
            "size": {"dataType":"string"},
            "grade": {"dataType":"string"},
            "image_url": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WikiManufacturerDetail": {
        "dataType": "refObject",
        "properties": {
            "manufacturer": {"dataType":"string","required":true},
            "display_name": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "description": {"dataType":"string"},
            "item_count": {"dataType":"double","required":true},
            "items": {"dataType":"array","array":{"dataType":"refObject","ref":"ManufacturerItem"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GameVersion": {
        "dataType": "refObject",
        "properties": {
            "version_id": {"dataType":"string","required":true},
            "version_type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["LIVE"]},{"dataType":"enum","enums":["PTU"]},{"dataType":"enum","enums":["EPTU"]}],"required":true},
            "version_number": {"dataType":"string","required":true},
            "build_number": {"dataType":"string"},
            "release_date": {"dataType":"string"},
            "is_active": {"dataType":"boolean","required":true},
            "last_data_update": {"dataType":"string"},
            "created_at": {"dataType":"string","required":true},
            "updated_at": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ActiveVersionsResponse": {
        "dataType": "refObject",
        "properties": {
            "LIVE": {"ref":"GameVersion"},
            "PTU": {"ref":"GameVersion"},
            "EPTU": {"ref":"GameVersion"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SelectVersionResponse": {
        "dataType": "refObject",
        "properties": {
            "success": {"dataType":"boolean","required":true},
            "version": {"ref":"GameVersion"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SelectVersionRequest": {
        "dataType": "refObject",
        "properties": {
            "version_id": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "QualityBand": {
        "dataType": "refObject",
        "properties": {
            "start": {"dataType":"double","required":true},
            "end": {"dataType":"double","required":true},
            "mappedValue": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ResourceSearchResult": {
        "dataType": "refObject",
        "properties": {
            "resource_id": {"dataType":"string","required":true},
            "game_item_id": {"dataType":"string","required":true},
            "resource_name": {"dataType":"string","required":true},
            "resource_icon": {"dataType":"string"},
            "resource_category": {"dataType":"string","required":true},
            "resource_subcategory": {"dataType":"string"},
            "max_stack_size": {"dataType":"double"},
            "base_value": {"dataType":"double"},
            "can_be_mined": {"dataType":"boolean","required":true},
            "can_be_purchased": {"dataType":"boolean","required":true},
            "can_be_salvaged": {"dataType":"boolean","required":true},
            "can_be_looted": {"dataType":"boolean","required":true},
            "blueprint_count": {"dataType":"double","required":true},
            "quality_bands": {"dataType":"array","array":{"dataType":"refObject","ref":"QualityBand"}},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SearchResourcesResponse": {
        "dataType": "refObject",
        "properties": {
            "resources": {"dataType":"array","array":{"dataType":"refObject","ref":"ResourceSearchResult"},"required":true},
            "total": {"dataType":"double","required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ResourceCategory": {
        "dataType": "refObject",
        "properties": {
            "category": {"dataType":"string","required":true},
            "subcategory": {"dataType":"string"},
            "count": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MiningLocation": {
        "dataType": "refObject",
        "properties": {
            "star_system": {"dataType":"string"},
            "planet_moon": {"dataType":"string"},
            "location_detail": {"dataType":"string"},
            "abundance": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "PurchaseLocation": {
        "dataType": "refObject",
        "properties": {
            "star_system": {"dataType":"string"},
            "planet_moon": {"dataType":"string"},
            "station": {"dataType":"string"},
            "average_price": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Resource": {
        "dataType": "refObject",
        "properties": {
            "resource_id": {"dataType":"string","required":true},
            "version_id": {"dataType":"string","required":true},
            "game_item_id": {"dataType":"string","required":true},
            "resource_name": {"dataType":"string","required":true},
            "resource_icon": {"dataType":"string"},
            "resource_category": {"dataType":"string","required":true},
            "resource_subcategory": {"dataType":"string"},
            "max_stack_size": {"dataType":"double"},
            "base_value": {"dataType":"double"},
            "can_be_mined": {"dataType":"boolean","required":true},
            "can_be_purchased": {"dataType":"boolean","required":true},
            "can_be_salvaged": {"dataType":"boolean","required":true},
            "can_be_looted": {"dataType":"boolean","required":true},
            "mining_locations": {"dataType":"array","array":{"dataType":"refObject","ref":"MiningLocation"}},
            "purchase_locations": {"dataType":"array","array":{"dataType":"refObject","ref":"PurchaseLocation"}},
            "quality_bands": {"dataType":"array","array":{"dataType":"refObject","ref":"QualityBand"}},
            "created_at": {"dataType":"string","required":true},
            "updated_at": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BlueprintRequiringResource": {
        "dataType": "refObject",
        "properties": {
            "blueprint_id": {"dataType":"string","required":true},
            "blueprint_name": {"dataType":"string","required":true},
            "output_item_name": {"dataType":"string","required":true},
            "output_item_icon": {"dataType":"string"},
            "quantity_required": {"dataType":"double","required":true},
            "min_quality_tier": {"dataType":"double"},
            "recommended_quality_tier": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ResourceDetailResponse": {
        "dataType": "refObject",
        "properties": {
            "resource": {"ref":"Resource","required":true},
            "blueprints_requiring": {"dataType":"array","array":{"dataType":"refObject","ref":"BlueprintRequiringResource"},"required":true},
            "market_price": {"dataType":"nestedObjectLiteral","nestedProperties":{"last_updated":{"dataType":"string"},"average_price":{"dataType":"double"},"max_price":{"dataType":"double"},"min_price":{"dataType":"double"}}},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "HaulingOrder": {
        "dataType": "refObject",
        "properties": {
            "resource_name": {"dataType":"string","required":true},
            "min_scu": {"dataType":"double","required":true},
            "max_scu": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MissionSearchResult": {
        "dataType": "refObject",
        "properties": {
            "mission_id": {"dataType":"string","required":true},
            "mission_code": {"dataType":"string","required":true},
            "mission_name": {"dataType":"string","required":true},
            "category": {"dataType":"string","required":true},
            "career_type": {"dataType":"string"},
            "legal_status": {"dataType":"string"},
            "difficulty_level": {"dataType":"double"},
            "star_system": {"dataType":"string"},
            "planet_moon": {"dataType":"string"},
            "faction": {"dataType":"string"},
            "credit_reward_min": {"dataType":"double"},
            "credit_reward_max": {"dataType":"double"},
            "blueprint_reward_count": {"dataType":"double","required":true},
            "blueprint_reward_names": {"dataType":"array","array":{"dataType":"string"}},
            "community_difficulty_avg": {"dataType":"double"},
            "community_satisfaction_avg": {"dataType":"double"},
            "is_chain_starter": {"dataType":"boolean","required":true},
            "is_chain_mission": {"dataType":"boolean","required":true},
            "is_shareable": {"dataType":"boolean","required":true},
            "is_unique_mission": {"dataType":"boolean","required":true},
            "is_illegal": {"dataType":"boolean"},
            "reputation_reward": {"dataType":"double"},
            "reward_scope": {"dataType":"string"},
            "reputation_reward_faction": {"dataType":"string"},
            "mission_giver_org": {"dataType":"string"},
            "associated_event": {"dataType":"string"},
            "ship_encounter_count": {"dataType":"double","required":true},
            "hauling_orders": {"dataType":"array","array":{"dataType":"refObject","ref":"HaulingOrder"}},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SearchMissionsResponse": {
        "dataType": "refObject",
        "properties": {
            "missions": {"dataType":"array","array":{"dataType":"refObject","ref":"MissionSearchResult"},"required":true},
            "total": {"dataType":"double","required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ItemReward": {
        "dataType": "refObject",
        "properties": {
            "name": {"dataType":"string","required":true},
            "ref": {"dataType":"string","required":true},
            "game_item_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "game_item_slug": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Mission": {
        "dataType": "refObject",
        "properties": {
            "mission_id": {"dataType":"string","required":true},
            "version_id": {"dataType":"string","required":true},
            "mission_code": {"dataType":"string","required":true},
            "mission_name": {"dataType":"string","required":true},
            "mission_description": {"dataType":"string"},
            "category": {"dataType":"string","required":true},
            "mission_type": {"dataType":"string"},
            "career_type": {"dataType":"string"},
            "legal_status": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["LEGAL"]},{"dataType":"enum","enums":["ILLEGAL"]},{"dataType":"enum","enums":["UNKNOWN"]}]},
            "difficulty_level": {"dataType":"double"},
            "star_system": {"dataType":"string"},
            "planet_moon": {"dataType":"string"},
            "location_detail": {"dataType":"string"},
            "mission_giver_org": {"dataType":"string"},
            "faction": {"dataType":"string"},
            "credit_reward_min": {"dataType":"double"},
            "credit_reward_max": {"dataType":"double"},
            "reputation_reward": {"dataType":"double"},
            "is_shareable": {"dataType":"boolean","required":true},
            "availability_type": {"dataType":"string"},
            "associated_event": {"dataType":"string"},
            "required_rank": {"dataType":"double"},
            "required_reputation": {"dataType":"double"},
            "is_chain_starter": {"dataType":"boolean","required":true},
            "is_chain_mission": {"dataType":"boolean","required":true},
            "is_unique_mission": {"dataType":"boolean","required":true},
            "prerequisite_missions": {"dataType":"array","array":{"dataType":"string"}},
            "estimated_uec_per_hour": {"dataType":"double"},
            "estimated_rep_per_hour": {"dataType":"double"},
            "rank_index": {"dataType":"double"},
            "reward_scope": {"dataType":"string"},
            "reputation_reward_faction": {"dataType":"string"},
            "min_standing": {"dataType":"string"},
            "max_standing": {"dataType":"string"},
            "min_standing_display": {"dataType":"string"},
            "max_standing_display": {"dataType":"string"},
            "can_reaccept_after_failing": {"dataType":"boolean"},
            "can_reaccept_after_abandoning": {"dataType":"boolean"},
            "abandoned_cooldown_time": {"dataType":"double"},
            "personal_cooldown_time": {"dataType":"double"},
            "deadline_seconds": {"dataType":"double"},
            "available_in_prison": {"dataType":"boolean"},
            "is_illegal": {"dataType":"boolean"},
            "is_lawful": {"dataType":"boolean"},
            "max_crimestat": {"dataType":"double"},
            "difficulty_from_broker": {"dataType":"double"},
            "time_to_complete": {"dataType":"double"},
            "accept_locations": {"dataType":"array","array":{"dataType":"string"}},
            "destinations": {"dataType":"array","array":{"dataType":"string"}},
            "item_rewards": {"dataType":"array","array":{"dataType":"refObject","ref":"ItemReward"}},
            "token_substitutions": {"ref":"Record_string.string_"},
            "community_difficulty_avg": {"dataType":"double"},
            "community_difficulty_count": {"dataType":"double","required":true},
            "community_satisfaction_avg": {"dataType":"double"},
            "community_satisfaction_count": {"dataType":"double","required":true},
            "data_source": {"dataType":"string","required":true},
            "is_verified": {"dataType":"boolean","required":true},
            "created_at": {"dataType":"string","required":true},
            "updated_at": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ReputationRank": {
        "dataType": "refObject",
        "properties": {
            "scope_code": {"dataType":"string","required":true},
            "scope_display_name": {"dataType":"string","required":true},
            "standing_code": {"dataType":"string","required":true},
            "standing_display_name": {"dataType":"string","required":true},
            "threshold": {"dataType":"double","required":true},
            "ceiling": {"dataType":"double","required":true},
            "rank_index": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GameEvent": {
        "dataType": "refObject",
        "properties": {
            "event_id": {"dataType":"string","required":true},
            "event_code": {"dataType":"string","required":true},
            "event_name": {"dataType":"string","required":true},
            "mission_count": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MissionHubSummary": {
        "dataType": "refObject",
        "properties": {
            "slug": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "mission_count": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MissionHubsResponse": {
        "dataType": "refObject",
        "properties": {
            "version_id": {"dataType":"string","required":true},
            "total_missions": {"dataType":"double","required":true},
            "givers": {"dataType":"array","array":{"dataType":"refObject","ref":"MissionHubSummary"},"required":true},
            "factions": {"dataType":"array","array":{"dataType":"refObject","ref":"MissionHubSummary"},"required":true},
            "types": {"dataType":"array","array":{"dataType":"refObject","ref":"MissionHubSummary"},"required":true},
            "systems": {"dataType":"array","array":{"dataType":"refObject","ref":"MissionHubSummary"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MissionHubKind": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["givers"]},{"dataType":"enum","enums":["factions"]},{"dataType":"enum","enums":["types"]},{"dataType":"enum","enums":["systems"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MissionHubTypeCount": {
        "dataType": "refObject",
        "properties": {
            "slug": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "mission_count": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MissionHubRank": {
        "dataType": "refObject",
        "properties": {
            "rank_index": {"dataType":"double","required":true},
            "standing_code": {"dataType":"string","required":true},
            "display_name": {"dataType":"string","required":true},
            "threshold": {"dataType":"double","required":true},
            "mission_count": {"dataType":"double","required":true},
            "new_blueprint_count": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MissionHubLadder": {
        "dataType": "refObject",
        "properties": {
            "scope_code": {"dataType":"string","required":true},
            "scope_display_name": {"dataType":"string","required":true},
            "mission_count": {"dataType":"double","required":true},
            "ranks": {"dataType":"array","array":{"dataType":"refObject","ref":"MissionHubRank"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MissionHubBlueprintItem": {
        "dataType": "refObject",
        "properties": {
            "blueprint_code": {"dataType":"string","required":true},
            "blueprint_name": {"dataType":"string","required":true},
            "game_item_id": {"dataType":"string","required":true},
            "item_name": {"dataType":"string","required":true},
            "item_slug": {"dataType":"string","required":true},
            "mission_count": {"dataType":"double","required":true},
            "min_rank_index": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MissionHubSort": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["name"]},{"dataType":"enum","enums":["rank"]},{"dataType":"enum","enums":["reputation"]},{"dataType":"enum","enums":["reward"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MissionHubBlueprintReward": {
        "dataType": "refObject",
        "properties": {
            "blueprint_code": {"dataType":"string","required":true},
            "blueprint_name": {"dataType":"string","required":true},
            "game_item_id": {"dataType":"string","required":true},
            "item_name": {"dataType":"string","required":true},
            "item_slug": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MissionHubMission": {
        "dataType": "refObject",
        "properties": {
            "mission_id": {"dataType":"string","required":true},
            "mission_code": {"dataType":"string","required":true},
            "mission_name": {"dataType":"string","required":true},
            "category": {"dataType":"string","required":true},
            "career_type": {"dataType":"string"},
            "legal_status": {"dataType":"string"},
            "difficulty_level": {"dataType":"double"},
            "star_system": {"dataType":"string"},
            "planet_moon": {"dataType":"string"},
            "faction": {"dataType":"string"},
            "credit_reward_min": {"dataType":"double"},
            "credit_reward_max": {"dataType":"double"},
            "blueprint_reward_count": {"dataType":"double","required":true},
            "blueprint_reward_names": {"dataType":"array","array":{"dataType":"string"}},
            "community_difficulty_avg": {"dataType":"double"},
            "community_satisfaction_avg": {"dataType":"double"},
            "is_chain_starter": {"dataType":"boolean","required":true},
            "is_chain_mission": {"dataType":"boolean","required":true},
            "is_shareable": {"dataType":"boolean","required":true},
            "is_unique_mission": {"dataType":"boolean","required":true},
            "is_illegal": {"dataType":"boolean"},
            "reputation_reward": {"dataType":"double"},
            "reward_scope": {"dataType":"string"},
            "reputation_reward_faction": {"dataType":"string"},
            "mission_giver_org": {"dataType":"string"},
            "associated_event": {"dataType":"string"},
            "ship_encounter_count": {"dataType":"double","required":true},
            "hauling_orders": {"dataType":"array","array":{"dataType":"refObject","ref":"HaulingOrder"}},
            "min_standing": {"dataType":"string"},
            "min_standing_display": {"dataType":"string"},
            "min_standing_rank_index": {"dataType":"double"},
            "min_standing_threshold": {"dataType":"double"},
            "min_standing_scope": {"dataType":"string"},
            "blueprint_rewards": {"dataType":"array","array":{"dataType":"refObject","ref":"MissionHubBlueprintReward"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MissionHubDetailResponse": {
        "dataType": "refObject",
        "properties": {
            "kind": {"ref":"MissionHubKind","required":true},
            "slug": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "version_id": {"dataType":"string","required":true},
            "mission_count": {"dataType":"double","required":true},
            "reward_min": {"dataType":"double"},
            "reward_max": {"dataType":"double"},
            "legal_count": {"dataType":"double","required":true},
            "illegal_count": {"dataType":"double","required":true},
            "blueprint_mission_count": {"dataType":"double","required":true},
            "givers": {"dataType":"array","array":{"dataType":"refObject","ref":"MissionHubSummary"},"required":true},
            "factions": {"dataType":"array","array":{"dataType":"refObject","ref":"MissionHubSummary"},"required":true},
            "types": {"dataType":"array","array":{"dataType":"refObject","ref":"MissionHubSummary"},"required":true},
            "systems": {"dataType":"array","array":{"dataType":"refObject","ref":"MissionHubSummary"},"required":true},
            "reputation_min": {"dataType":"double"},
            "reputation_max": {"dataType":"double"},
            "reputation_mission_count": {"dataType":"double","required":true},
            "reward_mission_count": {"dataType":"double","required":true},
            "type_counts": {"dataType":"array","array":{"dataType":"refObject","ref":"MissionHubTypeCount"},"required":true},
            "untyped_count": {"dataType":"double","required":true},
            "unlisted_system_count": {"dataType":"double","required":true},
            "ladders": {"dataType":"array","array":{"dataType":"refObject","ref":"MissionHubLadder"},"required":true},
            "unranked_mission_count": {"dataType":"double","required":true},
            "blueprint_rewards": {"dataType":"array","array":{"dataType":"refObject","ref":"MissionHubBlueprintItem"},"required":true},
            "filtered_count": {"dataType":"double","required":true},
            "sort": {"ref":"MissionHubSort","required":true},
            "missions": {"dataType":"array","array":{"dataType":"refObject","ref":"MissionHubMission"},"required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MissionBlueprintReward": {
        "dataType": "refObject",
        "properties": {
            "blueprint_id": {"dataType":"string","required":true},
            "blueprint_code": {"dataType":"string","required":true},
            "blueprint_name": {"dataType":"string","required":true},
            "output_item_name": {"dataType":"string","required":true},
            "output_game_item_id": {"dataType":"string","required":true},
            "output_game_item_slug": {"dataType":"string","required":true},
            "output_item_icon": {"dataType":"string"},
            "drop_probability": {"dataType":"double","required":true},
            "is_guaranteed": {"dataType":"boolean","required":true},
            "rarity": {"dataType":"string"},
            "tier": {"dataType":"double"},
            "user_owns": {"dataType":"boolean"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MissionRewardPool": {
        "dataType": "refObject",
        "properties": {
            "reward_pool_id": {"dataType":"double","required":true},
            "pool_name": {"dataType":"string"},
            "pool_chance": {"dataType":"double"},
            "reward_pool_size": {"dataType":"double","required":true},
            "selection_count": {"dataType":"double","required":true},
            "blueprints": {"dataType":"array","array":{"dataType":"refObject","ref":"MissionBlueprintReward"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ShipWave": {
        "dataType": "refObject",
        "properties": {
            "name": {"dataType":"string","required":true},
            "min_ships": {"dataType":"double","required":true},
            "max_ships": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ShipEncounter": {
        "dataType": "refObject",
        "properties": {
            "role": {"dataType":"string","required":true},
            "alignment": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["hostile"]},{"dataType":"enum","enums":["friendly"]},{"dataType":"enum","enums":["neutral"]}],"required":true},
            "waves": {"dataType":"array","array":{"dataType":"refObject","ref":"ShipWave"},"required":true},
            "ship_pool": {"dataType":"array","array":{"dataType":"string"}},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "NpcEncounter": {
        "dataType": "refObject",
        "properties": {
            "name": {"dataType":"string","required":true},
            "count": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "EntitySpawn": {
        "dataType": "refObject",
        "properties": {
            "name": {"dataType":"string","required":true},
            "count": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UserMissionRating": {
        "dataType": "refObject",
        "properties": {
            "difficulty_rating": {"dataType":"double","required":true},
            "satisfaction_rating": {"dataType":"double","required":true},
            "rating_comment": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MissionHubLinks": {
        "dataType": "refObject",
        "properties": {
            "giver": {"ref":"MissionHubSummary"},
            "faction": {"ref":"MissionHubSummary"},
            "type": {"ref":"MissionHubSummary"},
            "system": {"ref":"MissionHubSummary"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MissionDetailResponse": {
        "dataType": "refObject",
        "properties": {
            "mission": {"ref":"Mission","required":true},
            "blueprint_rewards": {"dataType":"array","array":{"dataType":"refObject","ref":"MissionRewardPool"},"required":true},
            "prerequisite_missions": {"dataType":"array","array":{"dataType":"refObject","ref":"Mission"}},
            "ship_encounters": {"dataType":"array","array":{"dataType":"refObject","ref":"ShipEncounter"}},
            "npc_encounters": {"dataType":"array","array":{"dataType":"refObject","ref":"NpcEncounter"}},
            "hauling_orders": {"dataType":"array","array":{"dataType":"refObject","ref":"HaulingOrder"}},
            "entity_spawns": {"dataType":"array","array":{"dataType":"refObject","ref":"EntitySpawn"}},
            "user_completed": {"dataType":"boolean"},
            "user_rating": {"ref":"UserMissionRating"},
            "hubs": {"ref":"MissionHubLinks"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BlueprintDetail": {
        "dataType": "refObject",
        "properties": {
            "blueprint_id": {"dataType":"string","required":true},
            "blueprint_code": {"dataType":"string","required":true},
            "blueprint_name": {"dataType":"string","required":true},
            "blueprint_description": {"dataType":"string"},
            "output_game_item_id": {"dataType":"string","required":true},
            "output_item_name": {"dataType":"string","required":true},
            "output_item_type": {"dataType":"string","required":true},
            "output_item_icon": {"dataType":"string"},
            "output_quantity": {"dataType":"double","required":true},
            "item_category": {"dataType":"string"},
            "item_subcategory": {"dataType":"string"},
            "rarity": {"dataType":"string"},
            "tier": {"dataType":"double"},
            "crafting_station_type": {"dataType":"string"},
            "crafting_time_seconds": {"dataType":"double"},
            "required_skill_level": {"dataType":"double"},
            "icon_url": {"dataType":"string"},
            "ingredient_count": {"dataType":"double","required":true},
            "drop_probability": {"dataType":"double","required":true},
            "is_guaranteed": {"dataType":"boolean","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OreTopLocation": {
        "dataType": "refObject",
        "properties": {
            "name": {"dataType":"string","required":true},
            "system": {"dataType":"string","required":true},
            "probability": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OreSearchResult": {
        "dataType": "refObject",
        "properties": {
            "name": {"dataType":"string","required":true},
            "displayName": {"dataType":"string","required":true},
            "resourceName": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "gameItemId": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "instability": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "resistance": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "optimalWindowMidpoint": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "optimalWindowThinness": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "explosionMultiplier": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "clusterFactor": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "rarity": {"dataType":"string","required":true},
            "marketPrice": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "locationCount": {"dataType":"double","required":true},
            "topLocations": {"dataType":"array","array":{"dataType":"refObject","ref":"OreTopLocation"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SearchOresResponse": {
        "dataType": "refObject",
        "properties": {
            "ores": {"dataType":"array","array":{"dataType":"refObject","ref":"OreSearchResult"},"required":true},
            "total": {"dataType":"double","required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OreLocation": {
        "dataType": "refObject",
        "properties": {
            "locationName": {"dataType":"string","required":true},
            "system": {"dataType":"string","required":true},
            "locationType": {"dataType":"string","required":true},
            "groupName": {"dataType":"string","required":true},
            "groupProbability": {"dataType":"double","required":true},
            "relativeProbability": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OreQualityDistribution": {
        "dataType": "refObject",
        "properties": {
            "miningType": {"dataType":"string","required":true},
            "rarity": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "min": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "max": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "mean": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "stddev": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OreDetailResponse": {
        "dataType": "refObject",
        "properties": {
            "name": {"dataType":"string","required":true},
            "displayName": {"dataType":"string","required":true},
            "resourceName": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "gameItemId": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "instability": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "resistance": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "optimalWindowMidpoint": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "optimalWindowMidpointRandomness": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "optimalWindowThinness": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "explosionMultiplier": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "clusterFactor": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "rarity": {"dataType":"string","required":true},
            "marketPrice": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "locations": {"dataType":"array","array":{"dataType":"refObject","ref":"OreLocation"},"required":true},
            "qualityDistributions": {"dataType":"array","array":{"dataType":"refObject","ref":"OreQualityDistribution"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "LocationGroup": {
        "dataType": "refObject",
        "properties": {
            "groupName": {"dataType":"string","required":true},
            "groupProbability": {"dataType":"double","required":true},
            "oreCount": {"dataType":"double","required":true},
            "topOres": {"dataType":"array","array":{"dataType":"string"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "LocationSearchResult": {
        "dataType": "refObject",
        "properties": {
            "name": {"dataType":"string","required":true},
            "displayName": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "system": {"dataType":"string","required":true},
            "locationType": {"dataType":"string","required":true},
            "groups": {"dataType":"array","array":{"dataType":"refObject","ref":"LocationGroup"},"required":true},
            "hasRefinery": {"dataType":"boolean","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SearchLocationsResponse": {
        "dataType": "refObject",
        "properties": {
            "locations": {"dataType":"array","array":{"dataType":"refObject","ref":"LocationSearchResult"},"required":true},
            "total": {"dataType":"double","required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "LocationOre": {
        "dataType": "refObject",
        "properties": {
            "presetName": {"dataType":"string","required":true},
            "displayName": {"dataType":"string","required":true},
            "elementName": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "resourceName": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "rarity": {"dataType":"string","required":true},
            "relativeProbability": {"dataType":"double","required":true},
            "instability": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "resistance": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "optimalWindowMidpoint": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "optimalWindowThinness": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "explosionMultiplier": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "clusterFactor": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "marketPrice": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "estimatedValue": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "LocationMiningGroup": {
        "dataType": "refObject",
        "properties": {
            "groupName": {"dataType":"string","required":true},
            "groupProbability": {"dataType":"double","required":true},
            "ores": {"dataType":"array","array":{"dataType":"refObject","ref":"LocationOre"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "LocationDetailResponse": {
        "dataType": "refObject",
        "properties": {
            "name": {"dataType":"string","required":true},
            "displayName": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "system": {"dataType":"string","required":true},
            "locationType": {"dataType":"string","required":true},
            "groups": {"dataType":"array","array":{"dataType":"refObject","ref":"LocationMiningGroup"},"required":true},
            "hasRefinery": {"dataType":"boolean","required":true},
            "amenities": {"dataType":"array","array":{"dataType":"string"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "RefiningMethod": {
        "dataType": "refObject",
        "properties": {
            "name": {"dataType":"string","required":true},
            "speed": {"dataType":"string","required":true},
            "quality": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "RefiningMethodsResponse": {
        "dataType": "refObject",
        "properties": {
            "methods": {"dataType":"array","array":{"dataType":"refObject","ref":"RefiningMethod"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Record_string.number_": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{},"additionalProperties":{"dataType":"double"},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "QualityContribution": {
        "dataType": "refObject",
        "properties": {
            "material_name": {"dataType":"string","required":true},
            "quality_tier": {"dataType":"double","required":true},
            "quality_value": {"dataType":"double","required":true},
            "weight": {"dataType":"double","required":true},
            "contribution": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CalculateQualityResponse": {
        "dataType": "refObject",
        "properties": {
            "output_quality_tier": {"dataType":"double","required":true},
            "output_quality_value": {"dataType":"double","required":true},
            "output_quantity": {"dataType":"double","required":true},
            "calculation_breakdown": {"dataType":"nestedObjectLiteral","nestedProperties":{"quality_contributions":{"dataType":"array","array":{"dataType":"refObject","ref":"QualityContribution"},"required":true},"input_weights":{"ref":"Record_string.number_","required":true},"formula_used":{"dataType":"string","required":true}},"required":true},
            "estimated_cost": {"dataType":"nestedObjectLiteral","nestedProperties":{"total_cost":{"dataType":"double","required":true},"crafting_station_fee":{"dataType":"double"},"material_cost":{"dataType":"double","required":true}},"required":true},
            "success_probability": {"dataType":"double","required":true},
            "critical_success_chance": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CraftingInputMaterial": {
        "dataType": "refObject",
        "properties": {
            "game_item_id": {"dataType":"string","required":true},
            "quantity": {"dataType":"double","required":true},
            "quality_tier": {"dataType":"double"},
            "quality_value": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CalculateQualityRequest": {
        "dataType": "refObject",
        "properties": {
            "blueprint_id": {"dataType":"string","required":true},
            "input_materials": {"dataType":"array","array":{"dataType":"refObject","ref":"CraftingInputMaterial"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SimulationResult": {
        "dataType": "refObject",
        "properties": {
            "material_configuration": {"dataType":"array","array":{"dataType":"refObject","ref":"CraftingInputMaterial"},"required":true},
            "output_quality_tier": {"dataType":"double","required":true},
            "output_quality_value": {"dataType":"double","required":true},
            "estimated_cost": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SimulateCraftingResponse": {
        "dataType": "refObject",
        "properties": {
            "blueprint_id": {"dataType":"string","required":true},
            "blueprint_name": {"dataType":"string","required":true},
            "simulation_results": {"dataType":"array","array":{"dataType":"refObject","ref":"SimulationResult"},"required":true},
            "best_result": {"ref":"SimulationResult","required":true},
            "worst_result": {"ref":"SimulationResult","required":true},
            "most_cost_effective": {"ref":"SimulationResult","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MaterialVariation": {
        "dataType": "refObject",
        "properties": {
            "game_item_id": {"dataType":"string","required":true},
            "quantity": {"dataType":"double","required":true},
            "quality_tiers": {"dataType":"array","array":{"dataType":"double"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SimulateCraftingRequest": {
        "dataType": "refObject",
        "properties": {
            "blueprint_id": {"dataType":"string","required":true},
            "material_variations": {"dataType":"array","array":{"dataType":"refObject","ref":"MaterialVariation"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "RecordCraftingResponse": {
        "dataType": "refObject",
        "properties": {
            "success": {"dataType":"boolean","required":true},
            "session_id": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "RecordCraftingRequest": {
        "dataType": "refObject",
        "properties": {
            "blueprint_id": {"dataType":"string","required":true},
            "input_materials": {"dataType":"array","array":{"dataType":"refObject","ref":"CraftingInputMaterial"},"required":true},
            "output_quality_tier": {"dataType":"double","required":true},
            "output_quality_value": {"dataType":"double","required":true},
            "output_quantity": {"dataType":"double","required":true},
            "was_critical_success": {"dataType":"boolean","required":true},
            "total_material_cost": {"dataType":"double"},
            "crafting_station_fee": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CraftingSessionHistory": {
        "dataType": "refObject",
        "properties": {
            "session_id": {"dataType":"string","required":true},
            "blueprint_id": {"dataType":"string","required":true},
            "blueprint_name": {"dataType":"string","required":true},
            "output_item_name": {"dataType":"string","required":true},
            "crafting_date": {"dataType":"string","required":true},
            "input_materials": {"dataType":"array","array":{"dataType":"refObject","ref":"CraftingInputMaterial"},"required":true},
            "output_quality_tier": {"dataType":"double","required":true},
            "output_quality_value": {"dataType":"double","required":true},
            "output_quantity": {"dataType":"double","required":true},
            "was_critical_success": {"dataType":"boolean","required":true},
            "total_material_cost": {"dataType":"double"},
            "crafting_station_fee": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GetCraftingHistoryResponse": {
        "dataType": "refObject",
        "properties": {
            "history": {"dataType":"array","array":{"dataType":"refObject","ref":"CraftingSessionHistory"},"required":true},
            "total": {"dataType":"double","required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MaterialAvailability": {
        "dataType": "refObject",
        "properties": {
            "game_item_id": {"dataType":"string","required":true},
            "material_name": {"dataType":"string","required":true},
            "quantity_required": {"dataType":"double","required":true},
            "quantity_available": {"dataType":"double","required":true},
            "is_sufficient": {"dataType":"boolean","required":true},
            "quality_tier_min": {"dataType":"double"},
            "quality_tier_max": {"dataType":"double"},
            "stock_lot_ids": {"dataType":"array","array":{"dataType":"string"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CraftableItem": {
        "dataType": "refObject",
        "properties": {
            "blueprint_id": {"dataType":"string","required":true},
            "blueprint_name": {"dataType":"string","required":true},
            "output_item_name": {"dataType":"string","required":true},
            "output_item_icon": {"dataType":"string"},
            "item_category": {"dataType":"string"},
            "rarity": {"dataType":"string"},
            "tier": {"dataType":"double"},
            "crafting_time_seconds": {"dataType":"double"},
            "can_craft": {"dataType":"boolean","required":true},
            "max_craftable_quantity": {"dataType":"double","required":true},
            "materials": {"dataType":"array","array":{"dataType":"refObject","ref":"MaterialAvailability"},"required":true},
            "missing_materials_count": {"dataType":"double","required":true},
            "estimated_cost_per_craft": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GetCraftableItemsResponse": {
        "dataType": "refObject",
        "properties": {
            "craftable_items": {"dataType":"array","array":{"dataType":"refObject","ref":"CraftableItem"},"required":true},
            "total": {"dataType":"double","required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
            "summary": {"dataType":"nestedObjectLiteral","nestedProperties":{"items_missing_materials":{"dataType":"double","required":true},"items_craftable_now":{"dataType":"double","required":true},"total_blueprints_owned":{"dataType":"double","required":true}},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BlueprintStatistics": {
        "dataType": "refObject",
        "properties": {
            "blueprint_id": {"dataType":"string","required":true},
            "blueprint_name": {"dataType":"string","required":true},
            "total_crafts": {"dataType":"double","required":true},
            "average_quality": {"dataType":"double","required":true},
            "success_rate": {"dataType":"double","required":true},
            "critical_successes": {"dataType":"double","required":true},
            "total_materials_cost": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GetCraftingStatisticsResponse": {
        "dataType": "refObject",
        "properties": {
            "total_sessions": {"dataType":"double","required":true},
            "unique_blueprints_crafted": {"dataType":"double","required":true},
            "average_output_quality": {"dataType":"double","required":true},
            "total_critical_successes": {"dataType":"double","required":true},
            "critical_success_rate": {"dataType":"double","required":true},
            "total_materials_cost": {"dataType":"double","required":true},
            "blueprint_statistics": {"dataType":"array","array":{"dataType":"refObject","ref":"BlueprintStatistics"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BlueprintSearchResult": {
        "dataType": "refObject",
        "properties": {
            "blueprint_id": {"dataType":"string","required":true},
            "blueprint_code": {"dataType":"string","required":true},
            "blueprint_name": {"dataType":"string","required":true},
            "output_item_name": {"dataType":"string","required":true},
            "output_item_icon": {"dataType":"string"},
            "item_category": {"dataType":"string"},
            "item_subcategory": {"dataType":"string"},
            "manufacturer": {"dataType":"string"},
            "manufacturer_name": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "source": {"dataType":"string"},
            "rarity": {"dataType":"string"},
            "tier": {"dataType":"double"},
            "ingredient_count": {"dataType":"double","required":true},
            "ingredients": {"dataType":"array","array":{"dataType":"nestedObjectLiteral","nestedProperties":{"quantity_required":{"dataType":"double","required":true},"icon_url":{"dataType":"string"},"sub_type":{"dataType":"string"},"name":{"dataType":"string","required":true}}},"required":true},
            "mission_count": {"dataType":"double","required":true},
            "crafting_time_seconds": {"dataType":"double"},
            "modifier_properties": {"dataType":"array","array":{"dataType":"string"}},
            "user_owns": {"dataType":"boolean"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SearchBlueprintsResponse": {
        "dataType": "refObject",
        "properties": {
            "blueprints": {"dataType":"array","array":{"dataType":"refObject","ref":"BlueprintSearchResult"},"required":true},
            "total": {"dataType":"double","required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BlueprintCategory": {
        "dataType": "refObject",
        "properties": {
            "category": {"dataType":"string","required":true},
            "subcategory": {"dataType":"string"},
            "count": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Blueprint": {
        "dataType": "refObject",
        "properties": {
            "blueprint_id": {"dataType":"string","required":true},
            "version_id": {"dataType":"string","required":true},
            "blueprint_code": {"dataType":"string","required":true},
            "blueprint_name": {"dataType":"string","required":true},
            "blueprint_description": {"dataType":"string"},
            "output_game_item_id": {"dataType":"string","required":true},
            "output_quantity": {"dataType":"double","required":true},
            "item_category": {"dataType":"string"},
            "item_subcategory": {"dataType":"string"},
            "rarity": {"dataType":"string"},
            "tier": {"dataType":"double"},
            "crafting_station_type": {"dataType":"string"},
            "crafting_time_seconds": {"dataType":"double"},
            "required_skill_level": {"dataType":"double"},
            "icon_url": {"dataType":"string"},
            "source": {"dataType":"string"},
            "is_active": {"dataType":"boolean","required":true},
            "created_at": {"dataType":"string","required":true},
            "updated_at": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GameItem": {
        "dataType": "refObject",
        "properties": {
            "game_item_id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "type": {"dataType":"string","required":true},
            "sub_type": {"dataType":"string"},
            "icon_url": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BlueprintIngredient": {
        "dataType": "refObject",
        "properties": {
            "ingredient_id": {"dataType":"string","required":true},
            "game_item": {"ref":"GameItem","required":true},
            "quantity_required": {"dataType":"double","required":true},
            "min_quality_tier": {"dataType":"double"},
            "recommended_quality_tier": {"dataType":"double"},
            "is_alternative": {"dataType":"boolean","required":true},
            "alternative_group": {"dataType":"double"},
            "slot_name": {"dataType":"string"},
            "slot_display_name": {"dataType":"string"},
            "market_price_min": {"dataType":"double"},
            "market_price_max": {"dataType":"double"},
            "user_inventory_quantity": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MissionRewardingBlueprint": {
        "dataType": "refObject",
        "properties": {
            "mission_id": {"dataType":"string","required":true},
            "mission_name": {"dataType":"string","required":true},
            "drop_probability": {"dataType":"double","required":true},
            "star_system": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SlotModifier": {
        "dataType": "refObject",
        "properties": {
            "slot_name": {"dataType":"string","required":true},
            "slot_display_name": {"dataType":"string","required":true},
            "property": {"dataType":"string","required":true},
            "start_quality": {"dataType":"double","required":true},
            "end_quality": {"dataType":"double","required":true},
            "modifier_at_start": {"dataType":"double","required":true},
            "modifier_at_end": {"dataType":"double","required":true},
            "modifier_type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["linear"]},{"dataType":"enum","enums":["additive"]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CraftedPropertyDef": {
        "dataType": "refObject",
        "properties": {
            "property_key": {"dataType":"string","required":true},
            "display_name": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "display_mode": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["raw"]},{"dataType":"enum","enums":["percent"]},{"dataType":"enum","enums":["negated_percent"]},{"dataType":"enum","enums":["scale"]},{"dataType":"enum","enums":["percent_of_base"]}],"required":true},
            "scale_factor": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "unit_label": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UserBlueprintAcquisition": {
        "dataType": "refObject",
        "properties": {
            "acquisition_date": {"dataType":"string","required":true},
            "acquisition_method": {"dataType":"string"},
            "acquisition_location": {"dataType":"string"},
            "acquisition_notes": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BlueprintDetailResponse": {
        "dataType": "refObject",
        "properties": {
            "blueprint": {"ref":"Blueprint","required":true},
            "output_item": {"ref":"GameItem","required":true},
            "manufacturer": {"dataType":"string"},
            "manufacturer_name": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "ingredients": {"dataType":"array","array":{"dataType":"refObject","ref":"BlueprintIngredient"},"required":true},
            "missions_rewarding": {"dataType":"array","array":{"dataType":"refObject","ref":"MissionRewardingBlueprint"},"required":true},
            "crafting_recipe": {"dataType":"nestedObjectLiteral","nestedProperties":{"max_output_quality_tier":{"dataType":"double","required":true},"min_output_quality_tier":{"dataType":"double","required":true},"quality_calculation_type":{"dataType":"string","required":true}}},
            "slot_modifiers": {"dataType":"array","array":{"dataType":"refObject","ref":"SlotModifier"},"required":true},
            "item_attributes": {"ref":"Record_string.string_","required":true},
            "crafted_property_defs": {"dataType":"array","array":{"dataType":"refObject","ref":"CraftedPropertyDef"}},
            "user_owns": {"dataType":"boolean"},
            "user_acquisition": {"ref":"UserBlueprintAcquisition"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CraftableBlueprintResult": {
        "dataType": "refObject",
        "properties": {
            "blueprint_id": {"dataType":"string","required":true},
            "blueprint_code": {"dataType":"string","required":true},
            "blueprint_name": {"dataType":"string","required":true},
            "output_item_name": {"dataType":"string","required":true},
            "output_item_icon": {"dataType":"string"},
            "item_category": {"dataType":"string"},
            "crafting_time_seconds": {"dataType":"double"},
            "max_craftable": {"dataType":"double","required":true},
            "ingredients": {"dataType":"array","array":{"dataType":"nestedObjectLiteral","nestedProperties":{"quality_value":{"dataType":"double"},"available_quantity":{"dataType":"double","required":true},"quantity_required":{"dataType":"double","required":true},"name":{"dataType":"string","required":true},"game_item_id":{"dataType":"string","required":true}}},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "EmailBounceKind": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["hard"]},{"dataType":"enum","enums":["soft"]},{"dataType":"enum","enums":["complaint"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "EmailDeliverabilityResponse": {
        "dataType": "refObject",
        "properties": {
            "has_email": {"dataType":"boolean","required":true},
            "email_verified": {"dataType":"boolean","required":true},
            "undeliverable": {"dataType":"boolean","required":true},
            "bounced_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "bounce_type": {"dataType":"union","subSchemas":[{"ref":"EmailBounceKind"},{"dataType":"enum","enums":[null]}],"required":true},
            "last_delivered_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "reverify_available_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "EmailReverifyResponse": {
        "dataType": "refObject",
        "properties": {
            "sent": {"dataType":"boolean","required":true},
            "reverify_available_at": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "LinkedDiscordChannel": {
        "dataType": "refObject",
        "properties": {
            "channel_id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "kind": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["text"]},{"dataType":"enum","enums":["forum"]},{"dataType":"enum","enums":["announcement"]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "LinkedDiscordServer": {
        "dataType": "refObject",
        "properties": {
            "guild_id": {"dataType":"string","required":true},
            "name": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "icon_url": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "bot_in_server": {"dataType":"boolean","required":true},
            "channels": {"dataType":"array","array":{"dataType":"refObject","ref":"LinkedDiscordChannel"},"required":true},
            "thread_channel_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "alert_channel_ids": {"dataType":"array","array":{"dataType":"string"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "LinkedDiscordServersResponse": {
        "dataType": "refObject",
        "properties": {
            "servers": {"dataType":"array","array":{"dataType":"refObject","ref":"LinkedDiscordServer"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdateLinkedDiscordServerRequest": {
        "dataType": "refObject",
        "properties": {
            "shop": {"dataType":"string"},
            "org": {"dataType":"string"},
            "thread_channel_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "alert_channel_ids": {"dataType":"array","array":{"dataType":"string"}},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "DiscordInstallClickRequest": {
        "dataType": "refObject",
        "properties": {
            "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["user"]},{"dataType":"enum","enums":["server"]}],"required":true},
            "src": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Record_string.boolean_": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{},"additionalProperties":{"dataType":"boolean"},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GetFeatureFlagResponse": {
        "dataType": "refObject",
        "properties": {
            "user_id": {"dataType":"string","required":true},
            "market_version": {"dataType":"enum","enums":["V2"],"required":true},
            "is_developer": {"dataType":"boolean","required":true},
            "has_override": {"dataType":"boolean","required":true},
            "flags": {"ref":"Record_string.boolean_","required":true},
            "overridden_flags": {"dataType":"array","array":{"dataType":"string"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SetFeatureFlagResponse": {
        "dataType": "refObject",
        "properties": {
            "user_id": {"dataType":"string","required":true},
            "message": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SetFeatureFlagRequest": {
        "dataType": "refObject",
        "properties": {
            "flag_name": {"dataType":"string","required":true},
            "enabled": {"dataType":"boolean","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "DashboardOwnerType": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["user"]},{"dataType":"enum","enums":["org"]},{"dataType":"enum","enums":["shop"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WidgetScope": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"nestedObjectLiteral","nestedProperties":{"kind":{"dataType":"enum","enums":["me"],"required":true}}},{"dataType":"nestedObjectLiteral","nestedProperties":{"kind":{"dataType":"enum","enums":["current_context"],"required":true}}},{"dataType":"nestedObjectLiteral","nestedProperties":{"kind":{"dataType":"enum","enums":["all_orgs"],"required":true}}},{"dataType":"nestedObjectLiteral","nestedProperties":{"kind":{"dataType":"enum","enums":["all_shops"],"required":true}}},{"dataType":"nestedObjectLiteral","nestedProperties":{"spectrumId":{"dataType":"string","required":true},"kind":{"dataType":"enum","enums":["specific_org"],"required":true}}},{"dataType":"nestedObjectLiteral","nestedProperties":{"shopId":{"dataType":"string","required":true},"kind":{"dataType":"enum","enums":["specific_shop"],"required":true}}}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WidgetLayout": {
        "dataType": "refObject",
        "properties": {
            "x": {"dataType":"double","required":true},
            "y": {"dataType":"double","required":true},
            "w": {"dataType":"double","required":true},
            "h": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Record_string.string-or-number-or-boolean_": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{},"additionalProperties":{"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"double"},{"dataType":"boolean"}]},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "DashboardWidget": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "type": {"dataType":"string","required":true},
            "scope": {"ref":"WidgetScope","required":true},
            "layout": {"ref":"WidgetLayout","required":true},
            "settings": {"ref":"Record_string.string-or-number-or-boolean_"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "DashboardConfig": {
        "dataType": "refObject",
        "properties": {
            "version": {"dataType":"double","required":true},
            "widgets": {"dataType":"array","array":{"dataType":"refObject","ref":"DashboardWidget"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "DashboardLayout": {
        "dataType": "refObject",
        "properties": {
            "owner_type": {"ref":"DashboardOwnerType","required":true},
            "owner_id": {"dataType":"string","required":true},
            "config": {"ref":"DashboardConfig","required":true},
            "updated_by": {"dataType":"string","required":true},
            "updated_at": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "DashboardLayoutResponse": {
        "dataType": "refAlias",
        "type": {"ref":"DashboardLayout","validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdateDashboardLayoutRequest": {
        "dataType": "refObject",
        "properties": {
            "owner_type": {"ref":"DashboardOwnerType","required":true},
            "owner_id": {"dataType":"string","required":true},
            "config": {"ref":"DashboardConfig","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "EnquiryTargetType": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["org"]},{"dataType":"enum","enums":["shop"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "EnquiryContactMethod": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["discord"]},{"dataType":"enum","enums":["site_message"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "EnquiryStatus": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["open"]},{"dataType":"enum","enums":["in_progress"]},{"dataType":"enum","enums":["completed"]},{"dataType":"enum","enums":["declined"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StorefrontEnquiry": {
        "dataType": "refObject",
        "properties": {
            "enquiry_id": {"dataType":"string","required":true},
            "target_type": {"ref":"EnquiryTargetType","required":true},
            "target": {"dataType":"string","required":true},
            "requested_subdomain": {"dataType":"string","required":true},
            "message": {"dataType":"string","required":true},
            "contact_method": {"ref":"EnquiryContactMethod","required":true},
            "status": {"ref":"EnquiryStatus","required":true},
            "submitted_by_username": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "created_at": {"dataType":"string","required":true},
            "updated_at": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StorefrontEnquiryResponse": {
        "dataType": "refObject",
        "properties": {
            "enquiry": {"dataType":"union","subSchemas":[{"ref":"StorefrontEnquiry"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CreateStorefrontEnquiryRequest": {
        "dataType": "refObject",
        "properties": {
            "target_type": {"ref":"EnquiryTargetType","required":true},
            "target_id": {"dataType":"string","required":true},
            "requested_subdomain": {"dataType":"string","required":true,"validators":{"maxLength":{"value":100}}},
            "message": {"dataType":"string","validators":{"maxLength":{"value":1000}}},
            "contact_method": {"ref":"EnquiryContactMethod","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ContractorSisterLinksResponse": {
        "dataType": "refObject",
        "properties": {
            "sc_orgs_url": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ContractKind": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["Support"]},{"dataType":"enum","enums":["Escort"]},{"dataType":"enum","enums":["Transport"]},{"dataType":"enum","enums":["Construction"]},{"dataType":"enum","enums":["Resource Acquisition"]},{"dataType":"enum","enums":["Rental"]},{"dataType":"enum","enums":["Delivery"]},{"dataType":"enum","enums":["Medical"]},{"dataType":"enum","enums":["Intelligence Services"]},{"dataType":"enum","enums":["Misc"]},{"dataType":"enum","enums":["Custom"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ContractAlertSubscription": {
        "dataType": "refObject",
        "properties": {
            "contractor_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "kinds": {"dataType":"union","subSchemas":[{"dataType":"array","array":{"dataType":"refAlias","ref":"ContractKind"}},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ContractAlertScope": {
        "dataType": "refObject",
        "properties": {
            "contractor_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "name": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ContractAlertsResponse": {
        "dataType": "refObject",
        "properties": {
            "subscriptions": {"dataType":"array","array":{"dataType":"refObject","ref":"ContractAlertSubscription"},"required":true},
            "scopes": {"dataType":"array","array":{"dataType":"refObject","ref":"ContractAlertScope"},"required":true},
            "kinds": {"dataType":"array","array":{"dataType":"refAlias","ref":"ContractKind"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdateContractAlertRequest": {
        "dataType": "refObject",
        "properties": {
            "contractor_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "enabled": {"dataType":"boolean","required":true},
            "kinds": {"dataType":"union","subSchemas":[{"dataType":"array","array":{"dataType":"refAlias","ref":"ContractKind"}},{"dataType":"enum","enums":[null]}]},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CartListingInfo": {
        "dataType": "refObject",
        "properties": {
            "listing_id": {"dataType":"string","required":true},
            "title": {"dataType":"string","required":true},
            "shop_id": {"dataType":"string","required":true},
            "shop_name": {"dataType":"string","required":true},
            "shop_slug": {"dataType":"string","required":true},
            "shop_owner_spectrum_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "shop_rating": {"dataType":"double","required":true},
            "status": {"dataType":"string","required":true},
            "shop_next_available": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CartVariantDetail": {
        "dataType": "refObject",
        "properties": {
            "variant_id": {"dataType":"string","required":true},
            "attributes": {"ref":"VariantAttributes","required":true},
            "display_name": {"dataType":"string","required":true},
            "short_name": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CartItemDetail": {
        "dataType": "refObject",
        "properties": {
            "cart_item_id": {"dataType":"string","required":true},
            "listing": {"ref":"CartListingInfo","required":true},
            "variant": {"ref":"CartVariantDetail","required":true},
            "quantity": {"dataType":"double","required":true},
            "price_per_unit": {"dataType":"double","required":true},
            "subtotal": {"dataType":"double","required":true},
            "available": {"dataType":"boolean","required":true},
            "quantity_available": {"dataType":"double","required":true},
            "price_changed": {"dataType":"boolean","required":true},
            "current_price": {"dataType":"double"},
            "others_in_cart": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GetCartResponse": {
        "dataType": "refObject",
        "properties": {
            "items": {"dataType":"array","array":{"dataType":"refObject","ref":"CartItemDetail"},"required":true},
            "total_price": {"dataType":"double","required":true},
            "item_count": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AddToCartResponse": {
        "dataType": "refObject",
        "properties": {
            "cart_item_id": {"dataType":"string","required":true},
            "message": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AddToCartRequest": {
        "dataType": "refObject",
        "properties": {
            "listing_id": {"dataType":"string","required":true},
            "variant_id": {"dataType":"string","required":true},
            "quantity": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdateCartItemRequest": {
        "dataType": "refObject",
        "properties": {
            "quantity": {"dataType":"double"},
            "variant_id": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UnavailableCartItem": {
        "dataType": "refObject",
        "properties": {
            "cart_item_id": {"dataType":"string","required":true},
            "listing_title": {"dataType":"string","required":true},
            "variant_display_name": {"dataType":"string","required":true},
            "reason": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CheckoutCartResponse": {
        "dataType": "refObject",
        "properties": {
            "result": {"dataType":"string","required":true},
            "offer_id": {"dataType":"string","required":true},
            "session_id": {"dataType":"string","required":true},
            "discord_invite": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "unavailable_items": {"dataType":"array","array":{"dataType":"refObject","ref":"UnavailableCartItem"}},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CheckoutCartRequest": {
        "dataType": "refObject",
        "properties": {
            "confirm_price_changes": {"dataType":"boolean"},
            "note": {"dataType":"string"},
            "shop_id": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BuyOrderVariantDetail": {
        "dataType": "refObject",
        "properties": {
            "variant_id": {"dataType":"string","required":true},
            "attributes": {"ref":"VariantAttributes","required":true},
            "display_name": {"dataType":"string","required":true},
            "short_name": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BuyOrderItemDetail": {
        "dataType": "refObject",
        "properties": {
            "order_item_id": {"dataType":"string","required":true},
            "listing_id": {"dataType":"string","required":true},
            "item_id": {"dataType":"string","required":true},
            "variant": {"ref":"BuyOrderVariantDetail","required":true},
            "quantity": {"dataType":"double","required":true},
            "price_per_unit": {"dataType":"double","required":true},
            "subtotal": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CreateBuyOrderResponse": {
        "dataType": "refObject",
        "properties": {
            "order_id": {"dataType":"string","required":true},
            "buyer_id": {"dataType":"string","required":true},
            "shop_id": {"dataType":"string","required":true},
            "total_price": {"dataType":"double","required":true},
            "status": {"dataType":"string","required":true},
            "created_at": {"dataType":"string","required":true},
            "item": {"ref":"BuyOrderItemDetail","required":true},
            "allocation_result": {"dataType":"nestedObjectLiteral","nestedProperties":{"total_allocated":{"dataType":"double","required":true},"total_requested":{"dataType":"double","required":true},"has_partial_allocations":{"dataType":"boolean","required":true}}},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CreateBuyOrderRequest": {
        "dataType": "refObject",
        "properties": {
            "listing_id": {"dataType":"string","required":true},
            "variant_id": {"dataType":"string","required":true},
            "quantity": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BuyOrderPhoto": {
        "dataType": "refObject",
        "properties": {
            "resource_id": {"dataType":"string","required":true},
            "url": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StandingBuyOrder": {
        "dataType": "refObject",
        "properties": {
            "buy_order_id": {"dataType":"string","required":true},
            "game_item_id": {"dataType":"string","required":true},
            "game_item_name": {"dataType":"string","required":true},
            "game_item_type": {"dataType":"string"},
            "buyer_id": {"dataType":"string","required":true},
            "buyer_name": {"dataType":"string","required":true},
            "quantity": {"dataType":"double","required":true},
            "quantity_fulfilled": {"dataType":"double","required":true},
            "price_per_unit": {"dataType":"double","required":true},
            "quality_tier_min": {"dataType":"double"},
            "quality_tier_max": {"dataType":"double"},
            "quality_value_min": {"dataType":"double"},
            "quality_value_max": {"dataType":"double"},
            "negotiable": {"dataType":"boolean","required":true},
            "status": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["active"]},{"dataType":"enum","enums":["fulfilled"]},{"dataType":"enum","enums":["cancelled"]},{"dataType":"enum","enums":["expired"]}],"required":true},
            "created_at": {"dataType":"string","required":true},
            "expires_at": {"dataType":"string"},
            "visibility": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["public"]},{"dataType":"enum","enums":["roster_only"]},{"dataType":"enum","enums":["private"]}]},
            "target_supplier_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "target_supplier_contractor_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "declined_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "photos": {"dataType":"array","array":{"dataType":"refObject","ref":"BuyOrderPhoto"}},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BuyOrderVisibility": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["public"]},{"dataType":"enum","enums":["roster_only"]},{"dataType":"enum","enums":["private"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CreateTargetedBuyOrderRequest": {
        "dataType": "refObject",
        "properties": {
            "game_item_id": {"dataType":"string","required":true},
            "quantity": {"dataType":"double","required":true},
            "price_per_unit": {"dataType":"double","required":true},
            "quality_tier_min": {"dataType":"double"},
            "quality_tier_max": {"dataType":"double"},
            "quality_value_min": {"dataType":"double"},
            "quality_value_max": {"dataType":"double"},
            "negotiable": {"dataType":"boolean"},
            "expires_in_days": {"dataType":"double"},
            "photo_resource_ids": {"dataType":"array","array":{"dataType":"string"}},
            "visibility": {"ref":"BuyOrderVisibility"},
            "target_supplier_id": {"dataType":"string"},
            "target_supplier_contractor_id": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SearchBuyOrdersResponse": {
        "dataType": "refObject",
        "properties": {
            "buy_orders": {"dataType":"array","array":{"dataType":"refObject","ref":"StandingBuyOrder"},"required":true},
            "total": {"dataType":"double","required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdateStandingBuyOrderRequest": {
        "dataType": "refObject",
        "properties": {
            "quantity": {"dataType":"double"},
            "price_per_unit": {"dataType":"double"},
            "quality_tier_min": {"dataType":"double"},
            "quality_tier_max": {"dataType":"double"},
            "quality_value_min": {"dataType":"double"},
            "quality_value_max": {"dataType":"double"},
            "negotiable": {"dataType":"boolean"},
            "expires_in_days": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BuyOrderFulfillmentOption": {
        "dataType": "refObject",
        "properties": {
            "shop_id": {"dataType":"string","required":true},
            "shop_name": {"dataType":"string","required":true},
            "listing_id": {"dataType":"string","required":true},
            "listing_title": {"dataType":"string","required":true},
            "variant_id": {"dataType":"string","required":true},
            "variant_display_name": {"dataType":"string","required":true},
            "variant_attributes": {"ref":"VariantAttributes","required":true},
            "available": {"dataType":"double","required":true},
            "price_per_unit": {"dataType":"double","required":true},
            "problem": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BuyOrderFulfillmentOptionsResponse": {
        "dataType": "refObject",
        "properties": {
            "options": {"dataType":"array","array":{"dataType":"refObject","ref":"BuyOrderFulfillmentOption"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "FulfillBuyOrderRequest": {
        "dataType": "refObject",
        "properties": {
            "listing_id": {"dataType":"string","required":true},
            "variant_id": {"dataType":"string","required":true},
            "quantity": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "DeclineBuyOrderRequest": {
        "dataType": "refObject",
        "properties": {
            "buy_order_id": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SellerNextAvailableResponse": {
        "dataType": "refObject",
        "properties": {
            "next_available": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "has_schedule": {"dataType":"boolean","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BidDetail": {
        "dataType": "refObject",
        "properties": {
            "bid_id": {"dataType":"string","required":true},
            "bidder": {"dataType":"nestedObjectLiteral","nestedProperties":{"is_you":{"dataType":"boolean","required":true},"bidder_number":{"dataType":"double","required":true},"avatar":{"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},"display_name":{"dataType":"string","required":true},"username":{"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true}},"required":true},
            "amount": {"dataType":"double","required":true},
            "is_active": {"dataType":"boolean","required":true},
            "created_at": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AuctionDetailResponse": {
        "dataType": "refObject",
        "properties": {
            "listing_id": {"dataType":"string","required":true},
            "end_time": {"dataType":"string","required":true},
            "min_bid_increment": {"dataType":"double","required":true},
            "buyout_price": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "reserve_price": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}]},
            "has_reserve": {"dataType":"boolean","required":true},
            "reserve_met": {"dataType":"union","subSchemas":[{"dataType":"boolean"},{"dataType":"enum","enums":[null]}],"required":true},
            "is_seller": {"dataType":"boolean","required":true},
            "status": {"dataType":"string","required":true},
            "current_highest_bid": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "total_bids": {"dataType":"double","required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
            "bids": {"dataType":"array","array":{"dataType":"refObject","ref":"BidDetail"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "PlaceBidResponse": {
        "dataType": "refObject",
        "properties": {
            "bid_id": {"dataType":"string","required":true},
            "amount": {"dataType":"double","required":true},
            "is_highest": {"dataType":"boolean","required":true},
            "current_highest": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "PlaceBidRequest": {
        "dataType": "refObject",
        "properties": {
            "amount": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OrgShopStats": {
        "dataType": "refObject",
        "properties": {
            "shop_id": {"dataType":"string","required":true},
            "slug": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "views": {"dataType":"double","required":true},
            "unique_viewers": {"dataType":"double","required":true},
            "cart_adds": {"dataType":"double","required":true},
            "orders": {"dataType":"double","required":true},
            "sales": {"dataType":"double","required":true},
            "conversion_rate": {"dataType":"double","required":true},
            "completed_orders": {"dataType":"double","required":true},
            "active_listings": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OrgStatsTotals": {
        "dataType": "refObject",
        "properties": {
            "views": {"dataType":"double","required":true},
            "unique_viewers": {"dataType":"double","required":true},
            "cart_adds": {"dataType":"double","required":true},
            "orders": {"dataType":"double","required":true},
            "sales": {"dataType":"double","required":true},
            "conversion_rate": {"dataType":"double","required":true},
            "completed_orders": {"dataType":"double","required":true},
            "active_listings": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OrgTopListing": {
        "dataType": "refObject",
        "properties": {
            "listing_id": {"dataType":"string","required":true},
            "title": {"dataType":"string","required":true},
            "shop_slug": {"dataType":"string","required":true},
            "views": {"dataType":"double","required":true},
            "sales": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OrgMemberOrders": {
        "dataType": "refObject",
        "properties": {
            "username": {"dataType":"string","required":true},
            "display_name": {"dataType":"string","required":true},
            "assigned": {"dataType":"double","required":true},
            "completed": {"dataType":"double","required":true},
            "open": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GetOrgStatsResponse": {
        "dataType": "refObject",
        "properties": {
            "spectrum_id": {"dataType":"string","required":true},
            "shops": {"dataType":"array","array":{"dataType":"refObject","ref":"OrgShopStats"},"required":true},
            "totals": {"ref":"OrgStatsTotals","required":true},
            "top_listings": {"dataType":"array","array":{"dataType":"refObject","ref":"OrgTopListing"},"required":true},
            "orders_by_member_visible": {"dataType":"boolean","required":true},
            "orders_by_member": {"dataType":"union","subSchemas":[{"dataType":"array","array":{"dataType":"refObject","ref":"OrgMemberOrders"}},{"dataType":"enum","enums":[null]}],"required":true},
            "unassigned_open_orders": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OrgCustomer": {
        "dataType": "refObject",
        "properties": {
            "user_id": {"dataType":"string","required":true},
            "username": {"dataType":"string","required":true},
            "display_name": {"dataType":"string","required":true},
            "avatar": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "orders": {"dataType":"double","required":true},
            "fulfilled_orders": {"dataType":"double","required":true},
            "total_value": {"dataType":"double","required":true},
            "last_order_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GetOrgCustomersResponse": {
        "dataType": "refObject",
        "properties": {
            "spectrum_id": {"dataType":"string","required":true},
            "customers": {"dataType":"array","array":{"dataType":"refObject","ref":"OrgCustomer"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "PriceDataPoint": {
        "dataType": "refObject",
        "properties": {
            "timestamp": {"dataType":"string","required":true},
            "avg_price": {"dataType":"double","required":true},
            "min_price": {"dataType":"double","required":true},
            "max_price": {"dataType":"double","required":true},
            "volume": {"dataType":"double","required":true},
            "quality_tier": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GetPriceHistoryResponse": {
        "dataType": "refObject",
        "properties": {
            "game_item_id": {"dataType":"string","required":true},
            "game_item_name": {"dataType":"string","required":true},
            "data": {"dataType":"array","array":{"dataType":"refObject","ref":"PriceDataPoint"},"required":true},
            "start_date": {"dataType":"string","required":true},
            "end_date": {"dataType":"string","required":true},
            "interval": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "QualityTierDistribution": {
        "dataType": "refObject",
        "properties": {
            "quality_tier": {"dataType":"double","required":true},
            "quantity_available": {"dataType":"double","required":true},
            "listing_count": {"dataType":"double","required":true},
            "avg_price": {"dataType":"double","required":true},
            "min_price": {"dataType":"double","required":true},
            "max_price": {"dataType":"double","required":true},
            "shop_count": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GetQualityDistributionResponse": {
        "dataType": "refObject",
        "properties": {
            "game_item_id": {"dataType":"string","required":true},
            "game_item_name": {"dataType":"string","required":true},
            "distribution": {"dataType":"array","array":{"dataType":"refObject","ref":"QualityTierDistribution"},"required":true},
            "total_quantity": {"dataType":"double","required":true},
            "start_date": {"dataType":"string"},
            "end_date": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "QualityTierSales": {
        "dataType": "refObject",
        "properties": {
            "quality_tier": {"dataType":"double","required":true},
            "volume": {"dataType":"double","required":true},
            "avg_price": {"dataType":"double","required":true},
            "avg_time_to_sale_hours": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "QualityTierPremium": {
        "dataType": "refObject",
        "properties": {
            "quality_tier": {"dataType":"double","required":true},
            "premium_percentage": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GetSellerStatsResponse": {
        "dataType": "refObject",
        "properties": {
            "shop_id": {"dataType":"string","required":true},
            "sales_by_quality": {"dataType":"array","array":{"dataType":"refObject","ref":"QualityTierSales"},"required":true},
            "inventory_distribution": {"dataType":"array","array":{"dataType":"refObject","ref":"QualityTierDistribution"},"required":true},
            "price_premiums": {"dataType":"array","array":{"dataType":"refObject","ref":"QualityTierPremium"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ListingConversionStat": {
        "dataType": "refObject",
        "properties": {
            "listing_id": {"dataType":"string","required":true},
            "title": {"dataType":"string","required":true},
            "views": {"dataType":"double","required":true},
            "unique_viewers": {"dataType":"double","required":true},
            "cart_adds": {"dataType":"double","required":true},
            "orders": {"dataType":"double","required":true},
            "sales": {"dataType":"double","required":true},
            "conversion_rate": {"dataType":"double","required":true},
            "created_at": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ListingStatsTotals": {
        "dataType": "refObject",
        "properties": {
            "views": {"dataType":"double","required":true},
            "unique_viewers": {"dataType":"double","required":true},
            "cart_adds": {"dataType":"double","required":true},
            "orders": {"dataType":"double","required":true},
            "sales": {"dataType":"double","required":true},
            "conversion_rate": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GetListingStatsResponse": {
        "dataType": "refObject",
        "properties": {
            "shop_id": {"dataType":"string","required":true},
            "listings": {"dataType":"array","array":{"dataType":"refObject","ref":"ListingConversionStat"},"required":true},
            "totals": {"ref":"ListingStatsTotals","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "TestAccountSummary": {
        "dataType": "refObject",
        "properties": {
            "user_id": {"dataType":"string","required":true},
            "username": {"dataType":"string","required":true},
            "display_name": {"dataType":"string","required":true},
            "created_at": {"dataType":"string","required":true},
            "banned": {"dataType":"boolean","required":true},
            "has_authenticator": {"dataType":"boolean","required":true},
            "last_login_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "failed_logins_24h": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "TestAccountListResponse": {
        "dataType": "refObject",
        "properties": {
            "login_enabled": {"dataType":"boolean","required":true},
            "accounts": {"dataType":"array","array":{"dataType":"refObject","ref":"TestAccountSummary"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CreateTestAccountResponse": {
        "dataType": "refObject",
        "properties": {
            "user_id": {"dataType":"string","required":true},
            "username": {"dataType":"string","required":true},
            "display_name": {"dataType":"string","required":true},
            "otpauth_uri": {"dataType":"string","required":true},
            "secret": {"dataType":"string","required":true},
            "manual_key": {"dataType":"string","required":true},
            "qr_data_url": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CreateTestAccountRequest": {
        "dataType": "refObject",
        "properties": {
            "username": {"dataType":"string","required":true,"validators":{"minLength":{"value":6},"maxLength":{"value":41}}},
            "display_name": {"dataType":"string","required":true,"validators":{"minLength":{"value":1},"maxLength":{"value":100}}},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "DeleteTestAccountResponse": {
        "dataType": "refObject",
        "properties": {
            "mode": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["deleted"]},{"dataType":"enum","enums":["disabled"]}],"required":true},
            "orgs": {"dataType":"double","required":true},
            "shops": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MarketVersion": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["V1"]},{"dataType":"enum","enums":["V2"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "FeatureFlagConfig": {
        "dataType": "refObject",
        "properties": {
            "flag_name": {"dataType":"string","required":true},
            "default_version": {"ref":"MarketVersion","required":true},
            "rollout_percentage": {"dataType":"double","required":true},
            "enabled": {"dataType":"boolean","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdateConfigRequest": {
        "dataType": "refObject",
        "properties": {
            "flag_name": {"dataType":"string","required":true},
            "default_version": {"ref":"MarketVersion"},
            "rollout_percentage": {"dataType":"double"},
            "enabled": {"dataType":"boolean"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "FeatureFlagStats": {
        "dataType": "refObject",
        "properties": {
            "flag_name": {"dataType":"string","required":true},
            "enabled": {"dataType":"boolean","required":true},
            "default_version": {"ref":"MarketVersion","required":true},
            "rollout_percentage": {"dataType":"double","required":true},
            "override_count": {"dataType":"double","required":true},
            "enabled_overrides": {"dataType":"double","required":true},
            "disabled_overrides": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UserOverrideWithName": {
        "dataType": "refObject",
        "properties": {
            "user_id": {"dataType":"string","required":true},
            "username": {"dataType":"string","required":true},
            "flag_name": {"dataType":"string","required":true},
            "enabled": {"dataType":"boolean","required":true},
            "updated_at": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UserOverridesResponse": {
        "dataType": "refObject",
        "properties": {
            "overrides": {"dataType":"array","array":{"dataType":"refObject","ref":"UserOverrideWithName"},"required":true},
            "total": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SetUserOverrideRequest": {
        "dataType": "refObject",
        "properties": {
            "username": {"dataType":"string","required":true},
            "flag_name": {"dataType":"string","required":true},
            "enabled": {"dataType":"boolean","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminStorefrontEnquiry": {
        "dataType": "refObject",
        "properties": {
            "enquiry_id": {"dataType":"string","required":true},
            "target_type": {"ref":"EnquiryTargetType","required":true},
            "target": {"dataType":"string","required":true},
            "requested_subdomain": {"dataType":"string","required":true},
            "message": {"dataType":"string","required":true},
            "contact_method": {"ref":"EnquiryContactMethod","required":true},
            "status": {"ref":"EnquiryStatus","required":true},
            "submitted_by_username": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "created_at": {"dataType":"string","required":true},
            "updated_at": {"dataType":"string","required":true},
            "target_name": {"dataType":"string","required":true},
            "is_test": {"dataType":"boolean","required":true},
            "submitted_by_user_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "discord_username": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "discord_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "staff_note": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "handled_by_username": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminEnquiryPage": {
        "dataType": "refObject",
        "properties": {
            "enquiries": {"dataType":"array","array":{"dataType":"refObject","ref":"AdminStorefrontEnquiry"},"required":true},
            "total": {"dataType":"double","required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdateStorefrontEnquiryRequest": {
        "dataType": "refObject",
        "properties": {
            "status": {"ref":"EnquiryStatus"},
            "staff_note": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"validators":{"maxLength":{"value":1000}}},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StillSellingListingAge": {
        "dataType": "refObject",
        "properties": {
            "days_30_60": {"dataType":"double","required":true},
            "days_60_90": {"dataType":"double","required":true},
            "days_90_plus": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StillSellingFeedbackReasonCounts": {
        "dataType": "refObject",
        "properties": {
            "not_playing": {"dataType":"double","required":true},
            "waiting_patch": {"dataType":"double","required":true},
            "not_enough_buyers": {"dataType":"double","required":true},
            "selling_elsewhere": {"dataType":"double","required":true},
            "too_much_work": {"dataType":"double","required":true},
            "about_sc_market": {"dataType":"double","required":true},
            "other": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StillSellingFeedbackText": {
        "dataType": "refObject",
        "properties": {
            "created_at": {"dataType":"string","required":true},
            "display_name": {"dataType":"string","required":true},
            "action": {"ref":"StillSellingAction","required":true},
            "field": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["about_sc_market"]},{"dataType":"enum","enums":["other"]},{"dataType":"enum","enums":["easier"]}],"required":true},
            "text": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StillSellingFeedbackGroup": {
        "dataType": "refObject",
        "properties": {
            "responses": {"dataType":"double","required":true},
            "reasons": {"ref":"StillSellingFeedbackReasonCounts","required":true},
            "texts": {"dataType":"array","array":{"dataType":"refObject","ref":"StillSellingFeedbackText"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StillSellingFeedbackSummary": {
        "dataType": "refObject",
        "properties": {
            "real": {"ref":"StillSellingFeedbackGroup","required":true},
            "test": {"ref":"StillSellingFeedbackGroup","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StillSellingTopRecipient": {
        "dataType": "refObject",
        "properties": {
            "display_name": {"dataType":"string","required":true},
            "listings": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StillSellingLocale": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["en"]},{"dataType":"enum","enums":["de"]},{"dataType":"enum","enums":["es"]},{"dataType":"enum","enums":["fr"]},{"dataType":"enum","enums":["ja"]},{"dataType":"enum","enums":["uk"]},{"dataType":"enum","enums":["zh-CN"]},{"dataType":"enum","enums":["zh-TW"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StillSellingButton": {
        "dataType": "refObject",
        "properties": {
            "label": {"dataType":"string","required":true},
            "url": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StillSellingSampleMessage": {
        "dataType": "refObject",
        "properties": {
            "locale": {"ref":"StillSellingLocale","required":true},
            "text": {"dataType":"string","required":true},
            "buttons": {"dataType":"array","array":{"dataType":"refObject","ref":"StillSellingButton"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StillSellingProgress": {
        "dataType": "refObject",
        "properties": {
            "sent": {"dataType":"double","required":true},
            "delivered": {"dataType":"double","required":true},
            "failed": {"dataType":"double","required":true},
            "failed_closed": {"dataType":"double","required":true},
            "in_flight": {"dataType":"double","required":true},
            "clicked_keep": {"dataType":"double","required":true},
            "clicked_pause": {"dataType":"double","required":true},
            "kept_listings": {"dataType":"double","required":true},
            "paused_listings": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StillSellingRunState": {
        "dataType": "refObject",
        "properties": {
            "running": {"dataType":"boolean","required":true},
            "started_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "finished_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "finish_reason": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "limit": {"dataType":"union","subSchemas":[{"dataType":"double"},{"dataType":"enum","enums":[null]}],"required":true},
            "sent_this_run": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StillSellingDryRun": {
        "dataType": "refObject",
        "properties": {
            "campaign": {"dataType":"string","required":true},
            "kill_switch_env": {"dataType":"string","required":true},
            "enabled": {"dataType":"boolean","required":true},
            "recipients": {"dataType":"double","required":true},
            "sellers": {"dataType":"double","required":true},
            "listings": {"dataType":"double","required":true},
            "listing_age": {"ref":"StillSellingListingAge","required":true},
            "max_recipients": {"dataType":"double","required":true},
            "max_recipients_env": {"dataType":"string","required":true},
            "over_cap": {"dataType":"boolean","required":true},
            "feedback": {"ref":"StillSellingFeedbackSummary","required":true},
            "top_recipients": {"dataType":"array","array":{"dataType":"refObject","ref":"StillSellingTopRecipient"},"required":true},
            "sample": {"ref":"StillSellingSampleMessage","required":true},
            "progress": {"ref":"StillSellingProgress","required":true},
            "run": {"ref":"StillSellingRunState","required":true},
            "batch_size": {"dataType":"double","required":true},
            "batch_pause_seconds": {"dataType":"double","required":true},
            "stale_days": {"dataType":"double","required":true},
            "inactive_days": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StillSellingSendResponse": {
        "dataType": "refObject",
        "properties": {
            "run": {"ref":"StillSellingRunState","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StillSellingSendRequest": {
        "dataType": "refObject",
        "properties": {
            "expected_recipients": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StillSellingTestResponse": {
        "dataType": "refObject",
        "properties": {
            "sample": {"dataType":"boolean","required":true},
            "message": {"ref":"StillSellingSampleMessage","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "StillSellingTestRequest": {
        "dataType": "refObject",
        "properties": {
            "locale": {"ref":"StillSellingLocale"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SpectrumMigrationStatus": {
        "dataType": "refObject",
        "properties": {
            "totalUsers": {"dataType":"double","required":true},
            "verifiedUsers": {"dataType":"double","required":true},
            "usersWithSpectrumId": {"dataType":"double","required":true},
            "usersNeedingMigration": {"dataType":"double","required":true},
            "usersWithoutSpectrumId": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MigrationResult": {
        "dataType": "refObject",
        "properties": {
            "totalUsers": {"dataType":"double","required":true},
            "successfulMigrations": {"dataType":"double","required":true},
            "failedMigrations": {"dataType":"double","required":true},
            "unverifiedUsers": {"dataType":"double","required":true},
            "errors": {"dataType":"array","array":{"dataType":"nestedObjectLiteral","nestedProperties":{"error":{"dataType":"string","required":true},"user_id":{"dataType":"string","required":true},"username":{"dataType":"string","required":true}}},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SpectrumMigrationResult": {
        "dataType": "refAlias",
        "type": {"ref":"MigrationResult","validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SpectrumMigrationSimulateRequest": {
        "dataType": "refObject",
        "properties": {
            "batchSize": {"dataType":"double"},
            "delayBetweenRequests": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SpectrumMigrationRunRequest": {
        "dataType": "refObject",
        "properties": {
            "batchSize": {"dataType":"double"},
            "delayBetweenRequests": {"dataType":"double"},
            "delayBetweenBatches": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SpectrumMigrationRollbackResponse": {
        "dataType": "refObject",
        "properties": {
            "usersAffected": {"dataType":"double","required":true},
            "message": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SpectrumMigrationRollbackRequest": {
        "dataType": "refObject",
        "properties": {
            "confirm": {"dataType":"boolean","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminActivityPoint": {
        "dataType": "refObject",
        "properties": {
            "date": {"dataType":"string","required":true},
            "count": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminActivityResponse": {
        "dataType": "refObject",
        "properties": {
            "daily": {"dataType":"array","array":{"dataType":"refObject","ref":"AdminActivityPoint"},"required":true},
            "weekly": {"dataType":"array","array":{"dataType":"refObject","ref":"AdminActivityPoint"},"required":true},
            "monthly": {"dataType":"array","array":{"dataType":"refObject","ref":"AdminActivityPoint"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SiteRole": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["user"]},{"dataType":"enum","enums":["admin"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminUser": {
        "dataType": "refObject",
        "properties": {
            "user_id": {"dataType":"string","required":true},
            "username": {"dataType":"string","required":true},
            "display_name": {"dataType":"string","required":true},
            "profile_description": {"dataType":"string","required":true},
            "role": {"ref":"SiteRole","required":true},
            "banned": {"dataType":"boolean","required":true},
            "avatar": {"dataType":"string","required":true},
            "banner": {"dataType":"string","required":true},
            "created_at": {"dataType":"string","required":true},
            "locale": {"dataType":"string","required":true},
            "rsi_confirmed": {"dataType":"boolean","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminUsersResponse": {
        "dataType": "refObject",
        "properties": {
            "users": {"dataType":"array","array":{"dataType":"refObject","ref":"AdminUser"},"required":true},
            "pagination": {"dataType":"nestedObjectLiteral","nestedProperties":{"has_prev":{"dataType":"boolean","required":true},"has_next":{"dataType":"boolean","required":true},"total_pages":{"dataType":"double","required":true},"total_users":{"dataType":"double","required":true},"page_size":{"dataType":"double","required":true},"page":{"dataType":"double","required":true}},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminUserSortField": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["created_at"]},{"dataType":"enum","enums":["username"]},{"dataType":"enum","enums":["display_name"]},{"dataType":"enum","enums":["role"]},{"dataType":"enum","enums":["banned"]},{"dataType":"enum","enums":["rsi_confirmed"]},{"dataType":"enum","enums":["locale"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MembershipAnalyticsPoint": {
        "dataType": "refObject",
        "properties": {
            "date": {"dataType":"string","required":true},
            "new_members": {"dataType":"double","required":true},
            "new_members_rsi_verified": {"dataType":"double","required":true},
            "new_members_rsi_unverified": {"dataType":"double","required":true},
            "cumulative_members": {"dataType":"double","required":true},
            "cumulative_members_rsi_verified": {"dataType":"double","required":true},
            "cumulative_members_rsi_unverified": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MembershipAnalyticsSummary": {
        "dataType": "refObject",
        "properties": {
            "total_members": {"dataType":"double","required":true},
            "admin_members": {"dataType":"double","required":true},
            "regular_members": {"dataType":"double","required":true},
            "rsi_confirmed_members": {"dataType":"double","required":true},
            "banned_members": {"dataType":"double","required":true},
            "new_members_30d": {"dataType":"double","required":true},
            "new_members_7d": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MembershipAnalyticsResponse": {
        "dataType": "refObject",
        "properties": {
            "daily_totals": {"dataType":"array","array":{"dataType":"refObject","ref":"MembershipAnalyticsPoint"},"required":true},
            "weekly_totals": {"dataType":"array","array":{"dataType":"refObject","ref":"MembershipAnalyticsPoint"},"required":true},
            "monthly_totals": {"dataType":"array","array":{"dataType":"refObject","ref":"MembershipAnalyticsPoint"},"required":true},
            "summary": {"ref":"MembershipAnalyticsSummary","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OfferAnalyticsPoint": {
        "dataType": "refObject",
        "properties": {
            "date": {"dataType":"string","required":true},
            "total": {"dataType":"double","required":true},
            "active": {"dataType":"double","required":true},
            "accepted": {"dataType":"double","required":true},
            "rejected": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OfferAnalyticsMonthlyPoint": {
        "dataType": "refObject",
        "properties": {
            "date": {"dataType":"string","required":true},
            "total": {"dataType":"double","required":true},
            "active": {"dataType":"double","required":true},
            "accepted": {"dataType":"double","required":true},
            "rejected": {"dataType":"double","required":true},
            "average_accepted_value": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OfferAnalyticsTopShop": {
        "dataType": "refObject",
        "properties": {
            "name": {"dataType":"string","required":true},
            "slug": {"dataType":"string","required":true},
            "accepted_offers": {"dataType":"double","required":true},
            "total_offers": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OfferAnalyticsTopUser": {
        "dataType": "refObject",
        "properties": {
            "username": {"dataType":"string","required":true},
            "accepted_offers": {"dataType":"double","required":true},
            "total_offers": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OfferAnalyticsResponse": {
        "dataType": "refObject",
        "properties": {
            "daily_totals": {"dataType":"array","array":{"dataType":"refObject","ref":"OfferAnalyticsPoint"},"required":true},
            "weekly_totals": {"dataType":"array","array":{"dataType":"refObject","ref":"OfferAnalyticsPoint"},"required":true},
            "monthly_totals": {"dataType":"array","array":{"dataType":"refObject","ref":"OfferAnalyticsMonthlyPoint"},"required":true},
            "top_shops": {"dataType":"array","array":{"dataType":"refObject","ref":"OfferAnalyticsTopShop"},"required":true},
            "top_users": {"dataType":"array","array":{"dataType":"refObject","ref":"OfferAnalyticsTopUser"},"required":true},
            "summary": {"dataType":"nestedObjectLiteral","nestedProperties":{"total_value":{"dataType":"double","required":true},"rejected_offers":{"dataType":"double","required":true},"accepted_offers":{"dataType":"double","required":true},"waiting_for_seller":{"dataType":"double","required":true},"waiting_for_buyer":{"dataType":"double","required":true},"active_offers":{"dataType":"double","required":true},"total_offers":{"dataType":"double","required":true}},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminAuditLogContractor": {
        "dataType": "refObject",
        "properties": {
            "contractor_id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "spectrum_id": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminAuditLogEntry": {
        "dataType": "refObject",
        "properties": {
            "audit_log_id": {"dataType":"string","required":true},
            "action": {"dataType":"string","required":true},
            "actor_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "actor": {"dataType":"union","subSchemas":[{"ref":"MinimalUser"},{"dataType":"enum","enums":[null]}],"required":true},
            "subject_type": {"dataType":"string","required":true},
            "subject_id": {"dataType":"string","required":true},
            "metadata": {"ref":"Record_string.unknown_","required":true},
            "created_at": {"dataType":"string","required":true},
            "contractor": {"dataType":"union","subSchemas":[{"ref":"AdminAuditLogContractor"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminAuditLogsResponse": {
        "dataType": "refObject",
        "properties": {
            "items": {"dataType":"array","array":{"dataType":"refObject","ref":"AdminAuditLogEntry"},"required":true},
            "total": {"dataType":"double","required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminTestNotificationData": {
        "dataType": "refObject",
        "properties": {
            "order_id": {"dataType":"string"},
            "contractor_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "message_id": {"dataType":"string"},
            "review_id": {"dataType":"string"},
            "status": {"dataType":"string"},
            "offer_id": {"dataType":"string"},
            "listing_id": {"dataType":"string"},
            "bid_id": {"dataType":"string"},
            "invite_id": {"dataType":"string"},
            "alert_id": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminTestNotificationResponse": {
        "dataType": "refObject",
        "properties": {
            "message": {"dataType":"string","required":true},
            "data": {"ref":"AdminTestNotificationData"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminTestNotificationType": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["order_create"]},{"dataType":"enum","enums":["order_assigned"]},{"dataType":"enum","enums":["order_message"]},{"dataType":"enum","enums":["order_review"]},{"dataType":"enum","enums":["order_status_fulfilled"]},{"dataType":"enum","enums":["order_status_in_progress"]},{"dataType":"enum","enums":["order_status_not_started"]},{"dataType":"enum","enums":["order_status_cancelled"]},{"dataType":"enum","enums":["offer_create"]},{"dataType":"enum","enums":["counter_offer_create"]},{"dataType":"enum","enums":["offer_message"]},{"dataType":"enum","enums":["market_item_bid"]},{"dataType":"enum","enums":["market_item_offer"]},{"dataType":"enum","enums":["contractor_invite"]},{"dataType":"enum","enums":["admin_alert"]},{"dataType":"enum","enums":["order_review_revision_requested"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminTestNotificationRequest": {
        "dataType": "refObject",
        "properties": {
            "notification_type": {"ref":"AdminTestNotificationType","required":true},
            "target_username": {"dataType":"string","required":true},
            "contractor_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ReachabilityBucket": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["today"]},{"dataType":"enum","enums":["this_week"]},{"dataType":"enum","enums":["this_month"]},{"dataType":"enum","enums":["over_a_month"]},{"dataType":"enum","enums":["unknown"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ReachabilityCount": {
        "dataType": "refObject",
        "properties": {
            "sellers": {"dataType":"double","required":true},
            "listings": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SellerReachabilityBucket": {
        "dataType": "refObject",
        "properties": {
            "sellers": {"dataType":"double","required":true},
            "listings": {"dataType":"double","required":true},
            "discord_dm": {"ref":"ReachabilityCount","required":true},
            "discord_dm_confirmed": {"ref":"ReachabilityCount","required":true},
            "discord_dm_closed": {"ref":"ReachabilityCount","required":true},
            "discord_server_or_app": {"ref":"ReachabilityCount","required":true},
            "email": {"ref":"ReachabilityCount","required":true},
            "email_confirmed": {"ref":"ReachabilityCount","required":true},
            "push": {"ref":"ReachabilityCount","required":true},
            "any": {"ref":"ReachabilityCount","required":true},
            "none": {"ref":"ReachabilityCount","required":true},
            "bucket": {"ref":"ReachabilityBucket","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SellerReachabilityCounts": {
        "dataType": "refObject",
        "properties": {
            "sellers": {"dataType":"double","required":true},
            "listings": {"dataType":"double","required":true},
            "discord_dm": {"ref":"ReachabilityCount","required":true},
            "discord_dm_confirmed": {"ref":"ReachabilityCount","required":true},
            "discord_dm_closed": {"ref":"ReachabilityCount","required":true},
            "discord_server_or_app": {"ref":"ReachabilityCount","required":true},
            "email": {"ref":"ReachabilityCount","required":true},
            "email_confirmed": {"ref":"ReachabilityCount","required":true},
            "push": {"ref":"ReachabilityCount","required":true},
            "any": {"ref":"ReachabilityCount","required":true},
            "none": {"ref":"ReachabilityCount","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "DiscordInstallSource": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["settings_notifications"]},{"dataType":"enum","enums":["settings_discord"]},{"dataType":"enum","enums":["org_discord"]},{"dataType":"enum","enums":["shop_dashboard"]},{"dataType":"enum","enums":["shop_settings"]},{"dataType":"enum","enums":["shop_hint"]},{"dataType":"enum","enums":["guide"]},{"dataType":"enum","enums":["faq"]},{"dataType":"enum","enums":["footer"]},{"dataType":"enum","enums":["discord_app"]},{"dataType":"enum","enums":["other"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "DiscordInstallClickCount": {
        "dataType": "refObject",
        "properties": {
            "install_type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["user"]},{"dataType":"enum","enums":["server"]}],"required":true},
            "src": {"ref":"DiscordInstallSource","required":true},
            "clicks_7d": {"dataType":"double","required":true},
            "clicks_30d": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SellerReachabilityReport": {
        "dataType": "refObject",
        "properties": {
            "generated_at": {"dataType":"string","required":true},
            "buckets": {"dataType":"array","array":{"dataType":"refObject","ref":"SellerReachabilityBucket"},"required":true},
            "totals": {"ref":"SellerReachabilityCounts","required":true},
            "signals": {"dataType":"nestedObjectLiteral","nestedProperties":{"push_delivery_results":{"dataType":"boolean","required":true},"email_delivered_window_days":{"dataType":"double","required":true},"email_delivery_results":{"dataType":"boolean","required":true},"discord_shared_server_fresh_days":{"dataType":"double","required":true},"discord_shared_server_checked_at":{"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},"discord_dm_refusal_codes":{"dataType":"array","array":{"dataType":"double"},"required":true},"discord_dm_result_retention_days":{"dataType":"double","required":true},"discord_dm_delivery_results":{"dataType":"boolean","required":true}},"required":true},
            "email_category": {"dataType":"enum","enums":["announcements"],"required":true},
            "install_clicks": {"dataType":"array","array":{"dataType":"refObject","ref":"DiscordInstallClickCount"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "PremiumTierName": {
        "dataType": "refAlias",
        "type": {"dataType":"enum","enums":["white_label"],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OrgPremiumTier": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "spectrum_id": {"dataType":"string","required":true},
            "contractor_name": {"dataType":"string","required":true},
            "tier": {"ref":"PremiumTierName","required":true},
            "custom_domain": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "granted_by": {"dataType":"string","required":true},
            "granted_at": {"dataType":"string","required":true},
            "revoked_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "OrgPremiumTierPage": {
        "dataType": "refObject",
        "properties": {
            "items": {"dataType":"array","array":{"dataType":"refObject","ref":"OrgPremiumTier"},"required":true},
            "total": {"dataType":"double","required":true},
            "page": {"dataType":"double","required":true},
            "page_size": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SetOrgPremiumRequest": {
        "dataType": "refObject",
        "properties": {
            "tier": {"ref":"PremiumTierName","required":true},
            "custom_domain": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SetOrgPremiumDomainRequest": {
        "dataType": "refObject",
        "properties": {
            "custom_domain": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "RevokeOrgPremiumResponse": {
        "dataType": "refObject",
        "properties": {
            "message": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminOrderCounts": {
        "dataType": "refObject",
        "properties": {
            "fulfilled": {"dataType":"double","required":true},
            "in-progress": {"dataType":"double","required":true},
            "not-started": {"dataType":"double","required":true},
            "cancelled": {"dataType":"double","required":true},
            "unassigned": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminOrderRating": {
        "dataType": "refObject",
        "properties": {
            "avg_rating": {"dataType":"double","required":true},
            "rating_count": {"dataType":"double","required":true},
            "total_rating": {"dataType":"double","required":true},
            "streak": {"dataType":"double","required":true},
            "total_orders": {"dataType":"double"},
            "response_rate": {"dataType":"double"},
            "total_assignments": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminOrderContractor": {
        "dataType": "refObject",
        "properties": {
            "spectrum_id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "avatar": {"dataType":"string","required":true},
            "rating": {"ref":"AdminOrderRating","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminOrderUser": {
        "dataType": "refObject",
        "properties": {
            "username": {"dataType":"string","required":true},
            "display_name": {"dataType":"string","required":true},
            "avatar": {"dataType":"string","required":true},
            "rating": {"ref":"AdminOrderRating","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminOrderShop": {
        "dataType": "refObject",
        "properties": {
            "name": {"dataType":"string","required":true},
            "slug": {"dataType":"string","required":true},
            "avatar": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminOrderStatus": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["fulfilled"]},{"dataType":"enum","enums":["in-progress"]},{"dataType":"enum","enums":["not-started"]},{"dataType":"enum","enums":["cancelled"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminOrderStub": {
        "dataType": "refObject",
        "properties": {
            "order_id": {"dataType":"string","required":true},
            "contractor": {"dataType":"union","subSchemas":[{"ref":"AdminOrderContractor"},{"dataType":"enum","enums":[null]}],"required":true},
            "assigned_to": {"dataType":"union","subSchemas":[{"ref":"AdminOrderUser"},{"dataType":"enum","enums":[null]}],"required":true},
            "customer": {"ref":"AdminOrderUser","required":true},
            "shop": {"dataType":"union","subSchemas":[{"ref":"AdminOrderShop"},{"dataType":"enum","enums":[null]}],"required":true},
            "status": {"ref":"AdminOrderStatus","required":true},
            "timestamp": {"dataType":"string","required":true},
            "service_name": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "cost": {"dataType":"string","required":true},
            "title": {"dataType":"string","required":true},
            "kind": {"dataType":"string","required":true},
            "payment_type": {"dataType":"string","required":true},
            "count": {"dataType":"double","required":true},
            "is_test": {"dataType":"boolean","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminOrdersPage": {
        "dataType": "refObject",
        "properties": {
            "item_counts": {"ref":"AdminOrderCounts","required":true},
            "items": {"dataType":"array","array":{"dataType":"refObject","ref":"AdminOrderStub"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminOrderSearchStatus": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["fulfilled"]},{"dataType":"enum","enums":["in-progress"]},{"dataType":"enum","enums":["not-started"]},{"dataType":"enum","enums":["cancelled"]},{"dataType":"enum","enums":["active"]},{"dataType":"enum","enums":["past"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminOrderSortMethod": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["title"]},{"dataType":"enum","enums":["customer_name"]},{"dataType":"enum","enums":["status"]},{"dataType":"enum","enums":["timestamp"]},{"dataType":"enum","enums":["contractor_name"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminOrderPeriodTotals": {
        "dataType": "refObject",
        "properties": {
            "date": {"dataType":"string","required":true},
            "total": {"dataType":"double","required":true},
            "in_progress": {"dataType":"double","required":true},
            "fulfilled": {"dataType":"double","required":true},
            "cancelled": {"dataType":"double","required":true},
            "not_started": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminOrderMonthTotals": {
        "dataType": "refObject",
        "properties": {
            "date": {"dataType":"string","required":true},
            "total": {"dataType":"double","required":true},
            "in_progress": {"dataType":"double","required":true},
            "fulfilled": {"dataType":"double","required":true},
            "cancelled": {"dataType":"double","required":true},
            "not_started": {"dataType":"double","required":true},
            "average_fulfilled_value": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminOrderTopShop": {
        "dataType": "refObject",
        "properties": {
            "name": {"dataType":"string","required":true},
            "slug": {"dataType":"string","required":true},
            "fulfilled_orders": {"dataType":"double","required":true},
            "total_orders": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminOrderTopUser": {
        "dataType": "refObject",
        "properties": {
            "username": {"dataType":"string","required":true},
            "fulfilled_orders": {"dataType":"double","required":true},
            "total_orders": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminOrderAnalytics": {
        "dataType": "refObject",
        "properties": {
            "daily_totals": {"dataType":"array","array":{"dataType":"refObject","ref":"AdminOrderPeriodTotals"},"required":true},
            "weekly_totals": {"dataType":"array","array":{"dataType":"refObject","ref":"AdminOrderPeriodTotals"},"required":true},
            "monthly_totals": {"dataType":"array","array":{"dataType":"refObject","ref":"AdminOrderMonthTotals"},"required":true},
            "top_shops": {"dataType":"array","array":{"dataType":"refObject","ref":"AdminOrderTopShop"},"required":true},
            "top_users": {"dataType":"array","array":{"dataType":"refObject","ref":"AdminOrderTopUser"},"required":true},
            "summary": {"dataType":"nestedObjectLiteral","nestedProperties":{"total_value":{"dataType":"double","required":true},"completed_orders":{"dataType":"double","required":true},"active_orders":{"dataType":"double","required":true},"total_orders":{"dataType":"double","required":true}},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ContentReportStatus": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["pending"]},{"dataType":"enum","enums":["in_progress"]},{"dataType":"enum","enums":["resolved"]},{"dataType":"enum","enums":["dismissed"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminContentReport": {
        "dataType": "refObject",
        "properties": {
            "report_id": {"dataType":"string","required":true},
            "reporter": {"ref":"MinimalUser","required":true},
            "reported_url": {"dataType":"string","required":true},
            "report_reason": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "report_details": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "status": {"ref":"ContentReportStatus","required":true},
            "created_at": {"dataType":"string","required":true},
            "handled_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "handled_by": {"dataType":"union","subSchemas":[{"ref":"MinimalUser"},{"dataType":"enum","enums":[null]}],"required":true},
            "notes": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminContentReportsPage": {
        "dataType": "refObject",
        "properties": {
            "reports": {"dataType":"array","array":{"dataType":"refObject","ref":"AdminContentReport"},"required":true},
            "pagination": {"dataType":"nestedObjectLiteral","nestedProperties":{"has_prev":{"dataType":"boolean","required":true},"has_next":{"dataType":"boolean","required":true},"total_pages":{"dataType":"double","required":true},"total_reports":{"dataType":"double","required":true},"page_size":{"dataType":"double","required":true},"page":{"dataType":"double","required":true}},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdateContentReportResponse": {
        "dataType": "refObject",
        "properties": {
            "result": {"dataType":"string","required":true},
            "report": {"ref":"AdminContentReport","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdateContentReportRequest": {
        "dataType": "refObject",
        "properties": {
            "status": {"ref":"ContentReportStatus","required":true},
            "notes": {"dataType":"string","validators":{"maxLength":{"value":2000}}},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "IdentitySearchRow": {
        "dataType": "refObject",
        "properties": {
            "user_id": {"dataType":"string","required":true},
            "username": {"dataType":"string","required":true},
            "display_name": {"dataType":"string","required":true},
            "role": {"dataType":"string","required":true},
            "rsi_confirmed": {"dataType":"boolean","required":true},
            "spectrum_user_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "discord_provider_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "discord_id_column": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "banned": {"dataType":"boolean","required":true},
            "is_test": {"dataType":"boolean","required":true},
            "is_tombstone": {"dataType":"boolean","required":true},
            "deletion_pending": {"dataType":"boolean","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "IdentitySearchResponse": {
        "dataType": "refObject",
        "properties": {
            "users": {"dataType":"array","array":{"dataType":"refObject","ref":"IdentitySearchRow"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "IdentityProvider": {
        "dataType": "refObject",
        "properties": {
            "provider_type": {"dataType":"string","required":true},
            "provider_id": {"dataType":"string","required":true},
            "provider_username": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "is_primary": {"dataType":"boolean","required":true},
            "linked_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "last_used_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "IdentitySession": {
        "dataType": "refObject",
        "properties": {
            "refreshed_at": {"dataType":"string","required":true},
            "expires_at": {"dataType":"string","required":true},
            "user_agent": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "IdentityActionKind": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["username_released"]},{"dataType":"enum","enums":["discord_unlinked"]},{"dataType":"enum","enums":["spectrum_cleared"]},{"dataType":"enum","enums":["spectrum_set"]},{"dataType":"enum","enums":["account_deactivated"]},{"dataType":"enum","enums":["account_reactivated"]},{"dataType":"enum","enums":["discord_link_skipped"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "IdentityAuditEntry": {
        "dataType": "refObject",
        "properties": {
            "audit_log_id": {"dataType":"string","required":true},
            "kind": {"ref":"IdentityActionKind","required":true},
            "actor_user_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "actor_username": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "reason": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "created_at": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "IdentityDetail": {
        "dataType": "refObject",
        "properties": {
            "user_id": {"dataType":"string","required":true},
            "username": {"dataType":"string","required":true},
            "display_name": {"dataType":"string","required":true},
            "role": {"dataType":"string","required":true},
            "rsi_confirmed": {"dataType":"boolean","required":true},
            "spectrum_user_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "discord_provider_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "discord_id_column": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "banned": {"dataType":"boolean","required":true},
            "is_test": {"dataType":"boolean","required":true},
            "is_tombstone": {"dataType":"boolean","required":true},
            "deletion_pending": {"dataType":"boolean","required":true},
            "created_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "deleted_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "deletion_scheduled_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "discord_column_stale": {"dataType":"boolean","required":true},
            "providers": {"dataType":"array","array":{"dataType":"refObject","ref":"IdentityProvider"},"required":true},
            "sessions": {"dataType":"array","array":{"dataType":"refObject","ref":"IdentitySession"},"required":true},
            "username_twins": {"dataType":"array","array":{"dataType":"nestedObjectLiteral","nestedProperties":{"username":{"dataType":"string","required":true},"user_id":{"dataType":"string","required":true}}},"required":true},
            "recent_actions": {"dataType":"array","array":{"dataType":"refObject","ref":"IdentityAuditEntry"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "IdentityActionResponse": {
        "dataType": "refObject",
        "properties": {
            "audit_log_id": {"dataType":"string","required":true},
            "kind": {"ref":"IdentityActionKind","required":true},
            "user": {"ref":"IdentityDetail","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "IdentityActionRequest": {
        "dataType": "refObject",
        "properties": {
            "reason": {"dataType":"string","required":true,"validators":{"minLength":{"value":5},"maxLength":{"value":500}}},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UnlinkDiscordRequest": {
        "dataType": "refObject",
        "properties": {
            "reason": {"dataType":"string","required":true,"validators":{"minLength":{"value":5},"maxLength":{"value":500}}},
            "allow_no_login": {"dataType":"boolean"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SpectrumFixRequest": {
        "dataType": "refObject",
        "properties": {
            "reason": {"dataType":"string","required":true,"validators":{"minLength":{"value":5},"maxLength":{"value":500}}},
            "mode": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["clear"]},{"dataType":"enum","enums":["set"]}],"required":true},
            "spectrum_user_id": {"dataType":"string","validators":{"pattern":{"value":"^[0-9]{1,20}$"}}},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ImportErrorResponse": {
        "dataType": "refObject",
        "properties": {
            "success": {"dataType":"enum","enums":[false],"required":true},
            "error": {"dataType":"string","required":true},
            "details": {"dataType":"string"},
            "timestamp": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ImportItemRename": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "oldName": {"dataType":"string","required":true},
            "newName": {"dataType":"string","required":true},
            "match": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["p4k_id"]},{"dataType":"enum","enums":["exact"]},{"dataType":"enum","enums":["cstone_uuid"]},{"dataType":"enum","enums":["fuzzy"]},{"dataType":"enum","enums":["normalized"]}],"required":true},
            "oldSource": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["cig"]},{"dataType":"enum","enums":["override"]},{"dataType":"enum","enums":["derived"]},{"dataType":"enum","enums":["key_derived"]},{"dataType":"enum","enums":["placeholder"]}]},
            "newSource": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["cig"]},{"dataType":"enum","enums":["override"]},{"dataType":"enum","enums":["derived"]},{"dataType":"enum","enums":["key_derived"]},{"dataType":"enum","enums":["placeholder"]}],"required":true},
            "p4kId": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ImportGameDataResponse": {
        "dataType": "refObject",
        "properties": {
            "success": {"dataType":"boolean","required":true},
            "summary": {"dataType":"nestedObjectLiteral","nestedProperties":{"shopItemsRemoved":{"dataType":"double","required":true},"shopsRemoved":{"dataType":"double","required":true},"shopItemsLinked":{"dataType":"double","required":true},"shopItemsImported":{"dataType":"double","required":true},"shopsImported":{"dataType":"double","required":true},"shipsFailed":{"dataType":"double","required":true},"shipsImported":{"dataType":"double","required":true},"shipsInserted":{"dataType":"double","required":true},"shipsProcessed":{"dataType":"double","required":true},"blueprintsUpdated":{"dataType":"double","required":true},"blueprintsInserted":{"dataType":"double","required":true},"blueprintsProcessed":{"dataType":"double","required":true},"missionsUpdated":{"dataType":"double","required":true},"missionsInserted":{"dataType":"double","required":true},"missionsProcessed":{"dataType":"double","required":true},"fullSetsCreated":{"dataType":"double","required":true},"itemNameConflicts":{"dataType":"double","required":true},"itemRenamesBySource":{"dataType":"nestedObjectLiteral","nestedProperties":{},"additionalProperties":{"dataType":"double"},"required":true},"nameChanges":{"dataType":"double","required":true},"updated":{"dataType":"double","required":true},"inserted":{"dataType":"double","required":true},"matchedFuzzy":{"dataType":"double","required":true},"matchedCStoneUUID":{"dataType":"double","required":true},"matchedExact":{"dataType":"double","required":true},"matched":{"dataType":"double","required":true},"existingDBItems":{"dataType":"double","required":true},"validP4KItems":{"dataType":"double","required":true},"totalP4KItems":{"dataType":"double","required":true}},"required":true},
            "itemRenames": {"dataType":"array","array":{"dataType":"refObject","ref":"ImportItemRename"},"required":true},
            "errors": {"dataType":"array","array":{"dataType":"string"},"required":true},
            "timestamp": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "GameDataImportJob": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "status": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["validating"]},{"dataType":"enum","enums":["extracting"]},{"dataType":"enum","enums":["importing"]},{"dataType":"enum","enums":["completed"]},{"dataType":"enum","enums":["failed"]}],"required":true},
            "startedAt": {"dataType":"string","required":true},
            "completedAt": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "progress": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "result": {"dataType":"union","subSchemas":[{"ref":"ImportGameDataResponse"},{"dataType":"enum","enums":[null]}],"required":true},
            "error": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "details": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "PagesDeployHookStatus": {
        "dataType": "refObject",
        "properties": {
            "configured": {"dataType":"boolean","required":true},
            "last_triggered_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "last_result": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["ok"]},{"dataType":"enum","enums":["failed"]},{"dataType":"enum","enums":[null]}],"required":true},
            "last_error": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "next_trigger_at": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "LastWipeStats": {
        "dataType": "refObject",
        "properties": {
            "wipe_id": {"dataType":"string","required":true},
            "ran_at": {"dataType":"string","required":true},
            "paused": {"dataType":"double","required":true},
            "relisted": {"dataType":"double","required":true},
            "messages_queued": {"dataType":"double","required":true},
            "messages_sent": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminAlertTargetType": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["org_members"]},{"dataType":"enum","enums":["all_users"]},{"dataType":"enum","enums":["org_owners"]},{"dataType":"enum","enums":["admins_only"]},{"dataType":"enum","enums":["specific_org"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminAlertChannel": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["in_app"]},{"dataType":"enum","enums":["push"]},{"dataType":"enum","enums":["email"]},{"dataType":"enum","enums":["discord_dm"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminAlert": {
        "dataType": "refObject",
        "properties": {
            "alert_id": {"dataType":"string","required":true},
            "title": {"dataType":"string","required":true,"validators":{"maxLength":{"value":200}}},
            "content": {"dataType":"string","required":true},
            "link": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "target_type": {"ref":"AdminAlertTargetType","required":true},
            "target_spectrum_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}],"required":true},
            "created_by": {"dataType":"string","required":true},
            "created_at": {"dataType":"string","required":true},
            "active": {"dataType":"boolean","required":true},
            "channels": {"dataType":"array","array":{"dataType":"refAlias","ref":"AdminAlertChannel"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminAlertsPage": {
        "dataType": "refObject",
        "properties": {
            "alerts": {"dataType":"array","array":{"dataType":"refObject","ref":"AdminAlert"},"required":true},
            "pagination": {"dataType":"nestedObjectLiteral","nestedProperties":{"has_prev":{"dataType":"boolean","required":true},"has_next":{"dataType":"boolean","required":true},"total_pages":{"dataType":"double","required":true},"total":{"dataType":"double","required":true},"page_size":{"dataType":"double","required":true},"page":{"dataType":"double","required":true}},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminAlertCreateRequest": {
        "dataType": "refObject",
        "properties": {
            "title": {"dataType":"string","required":true,"validators":{"maxLength":{"value":200}}},
            "content": {"dataType":"string","required":true},
            "link": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "target_type": {"ref":"AdminAlertTargetType","required":true},
            "target_spectrum_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "channels": {"dataType":"array","array":{"dataType":"refAlias","ref":"AdminAlertChannel"}},
            "confirm_email_all_users": {"dataType":"boolean"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminAlertAudiencePreview": {
        "dataType": "refObject",
        "properties": {
            "recipients": {"dataType":"double","required":true},
            "verified_emails": {"dataType":"double","required":true},
            "discord_linked": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminAlertUpdateRequest": {
        "dataType": "refObject",
        "properties": {
            "title": {"dataType":"string","validators":{"maxLength":{"value":200}}},
            "content": {"dataType":"string"},
            "link": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "target_type": {"ref":"AdminAlertTargetType"},
            "target_spectrum_id": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},
            "active": {"dataType":"boolean"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AdminAlertDeleteResponse": {
        "dataType": "refObject",
        "properties": {
            "success": {"dataType":"boolean","required":true},
            "message": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "AccountPrivacySettings": {
        "dataType": "refObject",
        "properties": {
            "hide_online_status": {"dataType":"boolean","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdateAccountPrivacyRequest": {
        "dataType": "refObject",
        "properties": {
            "hide_online_status": {"dataType":"boolean","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "RequestDeletionResponse": {
        "dataType": "refObject",
        "properties": {
            "scheduledAt": {"dataType":"string","required":true},
            "message": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "RequestDeletionBody": {
        "dataType": "refObject",
        "properties": {
            "reason": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "DeletionStatusResponse": {
        "dataType": "refObject",
        "properties": {
            "pending": {"dataType":"boolean","required":true},
            "scheduledAt": {"dataType":"string"},
            "isTombstone": {"dataType":"boolean","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "DeletionPreCheckResponse": {
        "dataType": "refObject",
        "properties": {
            "canDelete": {"dataType":"boolean","required":true},
            "blockers": {"dataType":"array","array":{"dataType":"nestedObjectLiteral","nestedProperties":{"detail":{"dataType":"string","required":true},"type":{"dataType":"string","required":true}}},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
};
const templateService = new ExpressTemplateService(models, {"noImplicitAdditionalProperties":"throw-on-extras","bodyCoercion":true});

// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa




export function RegisterRoutes(app: Router) {

    // ###########################################################################################################
    //  NOTE: If you do not see routes for all of your controllers in this file, then you might not have informed tsoa of where to look
    //      Please look into the "controllerPathGlobs" config option described in the readme: https://github.com/lukeautry/tsoa
    // ###########################################################################################################


    
        const argsWatchlistV2Controller_getWatchlist: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/watchlist',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(WatchlistV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(WatchlistV2Controller.prototype.getWatchlist)),

            async function WatchlistV2Controller_getWatchlist(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsWatchlistV2Controller_getWatchlist, request, response });

                const controller = new WatchlistV2Controller();

              await templateService.apiHandler({
                methodName: 'getWatchlist',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsWatchlistV2Controller_addWatchlistItem: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"AddWatchlistItemRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/watchlist',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(WatchlistV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(WatchlistV2Controller.prototype.addWatchlistItem)),

            async function WatchlistV2Controller_addWatchlistItem(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsWatchlistV2Controller_addWatchlistItem, request, response });

                const controller = new WatchlistV2Controller();

              await templateService.apiHandler({
                methodName: 'addWatchlistItem',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsWatchlistV2Controller_updateWatchlistItem: Record<string, TsoaRoute.ParameterSchema> = {
                watchlist_id: {"in":"path","name":"watchlist_id","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"UpdateWatchlistItemRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.patch('/watchlist/:watchlist_id',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(WatchlistV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(WatchlistV2Controller.prototype.updateWatchlistItem)),

            async function WatchlistV2Controller_updateWatchlistItem(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsWatchlistV2Controller_updateWatchlistItem, request, response });

                const controller = new WatchlistV2Controller();

              await templateService.apiHandler({
                methodName: 'updateWatchlistItem',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsWatchlistV2Controller_removeWatchlistItem: Record<string, TsoaRoute.ParameterSchema> = {
                watchlist_id: {"in":"path","name":"watchlist_id","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.delete('/watchlist/:watchlist_id',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(WatchlistV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(WatchlistV2Controller.prototype.removeWatchlistItem)),

            async function WatchlistV2Controller_removeWatchlistItem(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsWatchlistV2Controller_removeWatchlistItem, request, response });

                const controller = new WatchlistV2Controller();

              await templateService.apiHandler({
                methodName: 'removeWatchlistItem',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsVariantTypesV2Controller_getVariantTypes: Record<string, TsoaRoute.ParameterSchema> = {
        };
        app.get('/variant-types',
            ...(fetchMiddlewares<RequestHandler>(VariantTypesV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(VariantTypesV2Controller.prototype.getVariantTypes)),

            async function VariantTypesV2Controller_getVariantTypes(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsVariantTypesV2Controller_getVariantTypes, request, response });

                const controller = new VariantTypesV2Controller();

              await templateService.apiHandler({
                methodName: 'getVariantTypes',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsSuppliersV2Controller_getMySuppliers: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                status: {"in":"query","name":"status","dataType":"union","subSchemas":[{"dataType":"enum","enums":["active"]},{"dataType":"enum","enums":["suspended"]},{"dataType":"enum","enums":["removed"]}]},
                tier: {"in":"query","name":"tier","dataType":"union","subSchemas":[{"dataType":"enum","enums":["preferred"]},{"dataType":"enum","enums":["approved"]},{"dataType":"enum","enums":["restricted"]}]},
                page: {"in":"query","name":"page","dataType":"double"},
                page_size: {"in":"query","name":"page_size","dataType":"double"},
        };
        app.get('/suppliers',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(SuppliersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(SuppliersV2Controller.prototype.getMySuppliers)),

            async function SuppliersV2Controller_getMySuppliers(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsSuppliersV2Controller_getMySuppliers, request, response });

                const controller = new SuppliersV2Controller();

              await templateService.apiHandler({
                methodName: 'getMySuppliers',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsSuppliersV2Controller_addSupplier: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"AddSupplierRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/suppliers',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(SuppliersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(SuppliersV2Controller.prototype.addSupplier)),

            async function SuppliersV2Controller_addSupplier(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsSuppliersV2Controller_addSupplier, request, response });

                const controller = new SuppliersV2Controller();

              await templateService.apiHandler({
                methodName: 'addSupplier',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsSuppliersV2Controller_updateSupplier: Record<string, TsoaRoute.ParameterSchema> = {
                relationshipId: {"in":"path","name":"relationshipId","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"UpdateSupplierRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.patch('/suppliers/:relationshipId',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(SuppliersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(SuppliersV2Controller.prototype.updateSupplier)),

            async function SuppliersV2Controller_updateSupplier(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsSuppliersV2Controller_updateSupplier, request, response });

                const controller = new SuppliersV2Controller();

              await templateService.apiHandler({
                methodName: 'updateSupplier',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsSuppliersV2Controller_removeSupplier: Record<string, TsoaRoute.ParameterSchema> = {
                relationshipId: {"in":"path","name":"relationshipId","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.delete('/suppliers/:relationshipId',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(SuppliersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(SuppliersV2Controller.prototype.removeSupplier)),

            async function SuppliersV2Controller_removeSupplier(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsSuppliersV2Controller_removeSupplier, request, response });

                const controller = new SuppliersV2Controller();

              await templateService.apiHandler({
                methodName: 'removeSupplier',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsSuppliersV2Controller_getMyAggregators: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                page: {"in":"query","name":"page","dataType":"double"},
                page_size: {"in":"query","name":"page_size","dataType":"double"},
        };
        app.get('/suppliers/as-supplier',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(SuppliersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(SuppliersV2Controller.prototype.getMyAggregators)),

            async function SuppliersV2Controller_getMyAggregators(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsSuppliersV2Controller_getMyAggregators, request, response });

                const controller = new SuppliersV2Controller();

              await templateService.apiHandler({
                methodName: 'getMyAggregators',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsStockLotsV2Controller_createStockLot: Record<string, TsoaRoute.ParameterSchema> = {
                requestBody: {"in":"body","name":"requestBody","required":true,"ref":"CreateStockLotRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/stock-lots',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(StockLotsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(StockLotsV2Controller.prototype.createStockLot)),

            async function StockLotsV2Controller_createStockLot(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsStockLotsV2Controller_createStockLot, request, response });

                const controller = new StockLotsV2Controller();

              await templateService.apiHandler({
                methodName: 'createStockLot',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsStockLotsV2Controller_getStockLots: Record<string, TsoaRoute.ParameterSchema> = {
                listing_id: {"in":"query","name":"listing_id","dataType":"string"},
                game_item_id: {"in":"query","name":"game_item_id","dataType":"string"},
                location_id: {"in":"query","name":"location_id","dataType":"string"},
                listed: {"in":"query","name":"listed","dataType":"boolean"},
                variant_id: {"in":"query","name":"variant_id","dataType":"string"},
                quality_tier_min: {"in":"query","name":"quality_tier_min","dataType":"double"},
                quality_tier_max: {"in":"query","name":"quality_tier_max","dataType":"double"},
                spectrum_id: {"in":"query","name":"spectrum_id","dataType":"string"},
                page: {"in":"query","name":"page","dataType":"double"},
                page_size: {"in":"query","name":"page_size","dataType":"double"},
                shop_id: {"in":"query","name":"shop_id","dataType":"string"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/stock-lots',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(StockLotsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(StockLotsV2Controller.prototype.getStockLots)),

            async function StockLotsV2Controller_getStockLots(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsStockLotsV2Controller_getStockLots, request, response });

                const controller = new StockLotsV2Controller();

              await templateService.apiHandler({
                methodName: 'getStockLots',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsStockLotsV2Controller_updateStockLot: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
                requestBody: {"in":"body","name":"requestBody","required":true,"ref":"UpdateStockLotRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.put('/stock-lots/:id',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(StockLotsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(StockLotsV2Controller.prototype.updateStockLot)),

            async function StockLotsV2Controller_updateStockLot(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsStockLotsV2Controller_updateStockLot, request, response });

                const controller = new StockLotsV2Controller();

              await templateService.apiHandler({
                methodName: 'updateStockLot',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsStockLotsV2Controller_bulkUpdateStockLots: Record<string, TsoaRoute.ParameterSchema> = {
                requestBody: {"in":"body","name":"requestBody","required":true,"ref":"BulkUpdateStockLotsRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/stock-lots/bulk-update',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(StockLotsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(StockLotsV2Controller.prototype.bulkUpdateStockLots)),

            async function StockLotsV2Controller_bulkUpdateStockLots(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsStockLotsV2Controller_bulkUpdateStockLots, request, response });

                const controller = new StockLotsV2Controller();

              await templateService.apiHandler({
                methodName: 'bulkUpdateStockLots',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsStockLotsV2Controller_deleteStockLot: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.delete('/stock-lots/:id',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(StockLotsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(StockLotsV2Controller.prototype.deleteStockLot)),

            async function StockLotsV2Controller_deleteStockLot(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsStockLotsV2Controller_deleteStockLot, request, response });

                const controller = new StockLotsV2Controller();

              await templateService.apiHandler({
                methodName: 'deleteStockLot',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsShopsV2Controller_getMyShops: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/shops/mine',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller.prototype.getMyShops)),

            async function ShopsV2Controller_getMyShops(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsShopsV2Controller_getMyShops, request, response });

                const controller = new ShopsV2Controller();

              await templateService.apiHandler({
                methodName: 'getMyShops',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsShopsV2Controller_createShop: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                body: {"in":"body","name":"body","required":true,"ref":"CreateShopRequest"},
        };
        app.post('/shops',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller.prototype.createShop)),

            async function ShopsV2Controller_createShop(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsShopsV2Controller_createShop, request, response });

                const controller = new ShopsV2Controller();

              await templateService.apiHandler({
                methodName: 'createShop',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsShopsV2Controller_quickCreateShop: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                body: {"in":"body","name":"body","required":true,"ref":"QuickCreateShopRequest"},
        };
        app.post('/shops/quick',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller.prototype.quickCreateShop)),

            async function ShopsV2Controller_quickCreateShop(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsShopsV2Controller_quickCreateShop, request, response });

                const controller = new ShopsV2Controller();

              await templateService.apiHandler({
                methodName: 'quickCreateShop',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsShopsV2Controller_getShopsByOwner: Record<string, TsoaRoute.ParameterSchema> = {
                username: {"in":"query","name":"username","dataType":"string"},
                spectrum_id: {"in":"query","name":"spectrum_id","dataType":"string"},
        };
        app.get('/shops/by-owner',
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller.prototype.getShopsByOwner)),

            async function ShopsV2Controller_getShopsByOwner(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsShopsV2Controller_getShopsByOwner, request, response });

                const controller = new ShopsV2Controller();

              await templateService.apiHandler({
                methodName: 'getShopsByOwner',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsShopsV2Controller_getShopSlugAvailability: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                slug: {"in":"query","name":"slug","required":true,"dataType":"string"},
                contractor_id: {"in":"query","name":"contractor_id","dataType":"string"},
                shop_id: {"in":"query","name":"shop_id","dataType":"string"},
        };
        app.get('/shops/slug-availability',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller.prototype.getShopSlugAvailability)),

            async function ShopsV2Controller_getShopSlugAvailability(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsShopsV2Controller_getShopSlugAvailability, request, response });

                const controller = new ShopsV2Controller();

              await templateService.apiHandler({
                methodName: 'getShopSlugAvailability',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsShopsV2Controller_browseShops: Record<string, TsoaRoute.ParameterSchema> = {
                search: {"in":"query","name":"search","dataType":"string"},
                tag: {"in":"query","name":"tag","dataType":"string"},
                page: {"in":"query","name":"page","dataType":"double"},
                page_size: {"in":"query","name":"page_size","dataType":"double"},
                sort_by: {"in":"query","name":"sort_by","dataType":"union","subSchemas":[{"dataType":"enum","enums":["name"]},{"dataType":"enum","enums":["rating"]},{"dataType":"enum","enums":["created_at"]},{"dataType":"enum","enums":["total_sales"]}]},
                sort_order: {"in":"query","name":"sort_order","dataType":"union","subSchemas":[{"dataType":"enum","enums":["asc"]},{"dataType":"enum","enums":["desc"]}]},
                featured: {"in":"query","name":"featured","dataType":"boolean"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/shops',
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller.prototype.browseShops)),

            async function ShopsV2Controller_browseShops(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsShopsV2Controller_browseShops, request, response });

                const controller = new ShopsV2Controller();

              await templateService.apiHandler({
                methodName: 'browseShops',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsShopsV2Controller_getShop: Record<string, TsoaRoute.ParameterSchema> = {
                slug: {"in":"path","name":"slug","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/shops/:slug',
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller.prototype.getShop)),

            async function ShopsV2Controller_getShop(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsShopsV2Controller_getShop, request, response });

                const controller = new ShopsV2Controller();

              await templateService.apiHandler({
                methodName: 'getShop',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsShopsV2Controller_updateShop: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                shopId: {"in":"path","name":"shopId","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"UpdateShopRequest"},
        };
        app.put('/shops/:shopId',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller.prototype.updateShop)),

            async function ShopsV2Controller_updateShop(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsShopsV2Controller_updateShop, request, response });

                const controller = new ShopsV2Controller();

              await templateService.apiHandler({
                methodName: 'updateShop',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsShopsV2Controller_archiveShop: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                shopId: {"in":"path","name":"shopId","required":true,"dataType":"string"},
        };
        app.delete('/shops/:shopId',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller.prototype.archiveShop)),

            async function ShopsV2Controller_archiveShop(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsShopsV2Controller_archiveShop, request, response });

                const controller = new ShopsV2Controller();

              await templateService.apiHandler({
                methodName: 'archiveShop',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsShopsV2Controller_getShopReviews: Record<string, TsoaRoute.ParameterSchema> = {
                shopId: {"in":"path","name":"shopId","required":true,"dataType":"string"},
                page: {"in":"query","name":"page","dataType":"double"},
                page_size: {"in":"query","name":"page_size","dataType":"double"},
        };
        app.get('/shops/:shopId/reviews',
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller.prototype.getShopReviews)),

            async function ShopsV2Controller_getShopReviews(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsShopsV2Controller_getShopReviews, request, response });

                const controller = new ShopsV2Controller();

              await templateService.apiHandler({
                methodName: 'getShopReviews',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsShopsV2Controller_getShopWebhooks: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                shopId: {"in":"path","name":"shopId","required":true,"dataType":"string"},
        };
        app.get('/shops/:shopId/webhooks',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller.prototype.getShopWebhooks)),

            async function ShopsV2Controller_getShopWebhooks(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsShopsV2Controller_getShopWebhooks, request, response });

                const controller = new ShopsV2Controller();

              await templateService.apiHandler({
                methodName: 'getShopWebhooks',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsShopsV2Controller_createShopWebhook: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                shopId: {"in":"path","name":"shopId","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"CreateShopWebhookRequest"},
        };
        app.post('/shops/:shopId/webhooks',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller.prototype.createShopWebhook)),

            async function ShopsV2Controller_createShopWebhook(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsShopsV2Controller_createShopWebhook, request, response });

                const controller = new ShopsV2Controller();

              await templateService.apiHandler({
                methodName: 'createShopWebhook',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsShopsV2Controller_deleteShopWebhook: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                shopId: {"in":"path","name":"shopId","required":true,"dataType":"string"},
                webhookId: {"in":"path","name":"webhookId","required":true,"dataType":"string"},
        };
        app.delete('/shops/:shopId/webhooks/:webhookId',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller.prototype.deleteShopWebhook)),

            async function ShopsV2Controller_deleteShopWebhook(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsShopsV2Controller_deleteShopWebhook, request, response });

                const controller = new ShopsV2Controller();

              await templateService.apiHandler({
                methodName: 'deleteShopWebhook',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsShopsV2Controller_transferShop: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                shopId: {"in":"path","name":"shopId","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"TransferShopRequest"},
        };
        app.post('/shops/:shopId/transfer',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller.prototype.transferShop)),

            async function ShopsV2Controller_transferShop(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsShopsV2Controller_transferShop, request, response });

                const controller = new ShopsV2Controller();

              await templateService.apiHandler({
                methodName: 'transferShop',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsShopsV2Controller_getShopBlocklist: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                shopId: {"in":"path","name":"shopId","required":true,"dataType":"string"},
        };
        app.get('/shops/:shopId/blocklist',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller.prototype.getShopBlocklist)),

            async function ShopsV2Controller_getShopBlocklist(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsShopsV2Controller_getShopBlocklist, request, response });

                const controller = new ShopsV2Controller();

              await templateService.apiHandler({
                methodName: 'getShopBlocklist',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsShopsV2Controller_blockUserFromShop: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                shopId: {"in":"path","name":"shopId","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"BlockUserRequest"},
        };
        app.post('/shops/:shopId/blocklist',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller.prototype.blockUserFromShop)),

            async function ShopsV2Controller_blockUserFromShop(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsShopsV2Controller_blockUserFromShop, request, response });

                const controller = new ShopsV2Controller();

              await templateService.apiHandler({
                methodName: 'blockUserFromShop',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsShopsV2Controller_unblockUserFromShop: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                shopId: {"in":"path","name":"shopId","required":true,"dataType":"string"},
                blockedUserId: {"in":"path","name":"blockedUserId","required":true,"dataType":"string"},
        };
        app.delete('/shops/:shopId/blocklist/:blockedUserId',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller.prototype.unblockUserFromShop)),

            async function ShopsV2Controller_unblockUserFromShop(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsShopsV2Controller_unblockUserFromShop, request, response });

                const controller = new ShopsV2Controller();

              await templateService.apiHandler({
                methodName: 'unblockUserFromShop',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsShopsV2Controller_getShopCustomers: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                shopId: {"in":"path","name":"shopId","required":true,"dataType":"string"},
                page: {"in":"query","name":"page","dataType":"double"},
                page_size: {"in":"query","name":"page_size","dataType":"double"},
        };
        app.get('/shops/:shopId/customers',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller.prototype.getShopCustomers)),

            async function ShopsV2Controller_getShopCustomers(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsShopsV2Controller_getShopCustomers, request, response });

                const controller = new ShopsV2Controller();

              await templateService.apiHandler({
                methodName: 'getShopCustomers',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsShopsV2Controller_getShopOrderSettings: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                shopId: {"in":"path","name":"shopId","required":true,"dataType":"string"},
        };
        app.get('/shops/:shopId/order-settings',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller.prototype.getShopOrderSettings)),

            async function ShopsV2Controller_getShopOrderSettings(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsShopsV2Controller_getShopOrderSettings, request, response });

                const controller = new ShopsV2Controller();

              await templateService.apiHandler({
                methodName: 'getShopOrderSettings',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsShopsV2Controller_upsertShopOrderSetting: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                shopId: {"in":"path","name":"shopId","required":true,"dataType":"string"},
                settingType: {"in":"path","name":"settingType","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"UpsertShopOrderSettingRequest"},
        };
        app.put('/shops/:shopId/order-settings/:settingType',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller.prototype.upsertShopOrderSetting)),

            async function ShopsV2Controller_upsertShopOrderSetting(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsShopsV2Controller_upsertShopOrderSetting, request, response });

                const controller = new ShopsV2Controller();

              await templateService.apiHandler({
                methodName: 'upsertShopOrderSetting',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsShopsV2Controller_deleteShopOrderSetting: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                shopId: {"in":"path","name":"shopId","required":true,"dataType":"string"},
                settingType: {"in":"path","name":"settingType","required":true,"dataType":"string"},
        };
        app.delete('/shops/:shopId/order-settings/:settingType',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ShopsV2Controller.prototype.deleteShopOrderSetting)),

            async function ShopsV2Controller_deleteShopOrderSetting(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsShopsV2Controller_deleteShopOrderSetting, request, response });

                const controller = new ShopsV2Controller();

              await templateService.apiHandler({
                methodName: 'deleteShopOrderSetting',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsOrgStorefrontV2Controller_getStorefronts: Record<string, TsoaRoute.ParameterSchema> = {
                page: {"in":"query","name":"page","dataType":"double"},
                page_size: {"in":"query","name":"page_size","dataType":"double"},
                field: {"in":"query","name":"field","dataType":"string"},
                featured: {"in":"query","name":"featured","dataType":"boolean"},
        };
        app.get('/contractors/storefronts',
            ...(fetchMiddlewares<RequestHandler>(OrgStorefrontV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(OrgStorefrontV2Controller.prototype.getStorefronts)),

            async function OrgStorefrontV2Controller_getStorefronts(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsOrgStorefrontV2Controller_getStorefronts, request, response });

                const controller = new OrgStorefrontV2Controller();

              await templateService.apiHandler({
                methodName: 'getStorefronts',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsOrgStorefrontV2Controller_getOrgStorefront: Record<string, TsoaRoute.ParameterSchema> = {
                spectrum_id: {"in":"path","name":"spectrum_id","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/contractors/:spectrum_id/storefront',
            ...(fetchMiddlewares<RequestHandler>(OrgStorefrontV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(OrgStorefrontV2Controller.prototype.getOrgStorefront)),

            async function OrgStorefrontV2Controller_getOrgStorefront(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsOrgStorefrontV2Controller_getOrgStorefront, request, response });

                const controller = new OrgStorefrontV2Controller();

              await templateService.apiHandler({
                methodName: 'getOrgStorefront',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsOrgStorefrontV2Controller_getOrgStorefrontStatus: Record<string, TsoaRoute.ParameterSchema> = {
                spectrum_id: {"in":"path","name":"spectrum_id","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/contractors/:spectrum_id/storefront/status',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(OrgStorefrontV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(OrgStorefrontV2Controller.prototype.getOrgStorefrontStatus)),

            async function OrgStorefrontV2Controller_getOrgStorefrontStatus(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsOrgStorefrontV2Controller_getOrgStorefrontStatus, request, response });

                const controller = new OrgStorefrontV2Controller();

              await templateService.apiHandler({
                methodName: 'getOrgStorefrontStatus',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsOrgStorefrontV2Controller_setOrgStorefrontDirectory: Record<string, TsoaRoute.ParameterSchema> = {
                spectrum_id: {"in":"path","name":"spectrum_id","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"StorefrontDirectoryRequest"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.put('/contractors/:spectrum_id/storefront/directory',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(OrgStorefrontV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(OrgStorefrontV2Controller.prototype.setOrgStorefrontDirectory)),

            async function OrgStorefrontV2Controller_setOrgStorefrontDirectory(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsOrgStorefrontV2Controller_setOrgStorefrontDirectory, request, response });

                const controller = new OrgStorefrontV2Controller();

              await templateService.apiHandler({
                methodName: 'setOrgStorefrontDirectory',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsShopStorefrontV2Controller_getShopStorefrontDirectory: Record<string, TsoaRoute.ParameterSchema> = {
                shopId: {"in":"path","name":"shopId","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/shops/:shopId/storefront/directory',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ShopStorefrontV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ShopStorefrontV2Controller.prototype.getShopStorefrontDirectory)),

            async function ShopStorefrontV2Controller_getShopStorefrontDirectory(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsShopStorefrontV2Controller_getShopStorefrontDirectory, request, response });

                const controller = new ShopStorefrontV2Controller();

              await templateService.apiHandler({
                methodName: 'getShopStorefrontDirectory',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsShopStorefrontV2Controller_setShopStorefrontDirectory: Record<string, TsoaRoute.ParameterSchema> = {
                shopId: {"in":"path","name":"shopId","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"StorefrontDirectoryRequest"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.put('/shops/:shopId/storefront/directory',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ShopStorefrontV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ShopStorefrontV2Controller.prototype.setShopStorefrontDirectory)),

            async function ShopStorefrontV2Controller_setShopStorefrontDirectory(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsShopStorefrontV2Controller_setShopStorefrontDirectory, request, response });

                const controller = new ShopStorefrontV2Controller();

              await templateService.apiHandler({
                methodName: 'setShopStorefrontDirectory',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsRequisitionsV2Controller_createRequisition: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"CreateRequisitionRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/requisitions',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(RequisitionsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(RequisitionsV2Controller.prototype.createRequisition)),

            async function RequisitionsV2Controller_createRequisition(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsRequisitionsV2Controller_createRequisition, request, response });

                const controller = new RequisitionsV2Controller();

              await templateService.apiHandler({
                methodName: 'createRequisition',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsRequisitionsV2Controller_getRequisitions: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                role: {"in":"query","name":"role","dataType":"union","subSchemas":[{"dataType":"enum","enums":["buyer"]},{"dataType":"enum","enums":["supplier"]}]},
                status: {"in":"query","name":"status","dataType":"union","subSchemas":[{"dataType":"enum","enums":["not-started"]},{"dataType":"enum","enums":["in-progress"]},{"dataType":"enum","enums":["fulfilled"]},{"dataType":"enum","enums":["cancelled"]}]},
                page: {"in":"query","name":"page","dataType":"double"},
                page_size: {"in":"query","name":"page_size","dataType":"double"},
        };
        app.get('/requisitions',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(RequisitionsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(RequisitionsV2Controller.prototype.getRequisitions)),

            async function RequisitionsV2Controller_getRequisitions(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsRequisitionsV2Controller_getRequisitions, request, response });

                const controller = new RequisitionsV2Controller();

              await templateService.apiHandler({
                methodName: 'getRequisitions',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsRequisitionsV2Controller_getRequisition: Record<string, TsoaRoute.ParameterSchema> = {
                orderId: {"in":"path","name":"orderId","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/requisitions/:orderId',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(RequisitionsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(RequisitionsV2Controller.prototype.getRequisition)),

            async function RequisitionsV2Controller_getRequisition(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsRequisitionsV2Controller_getRequisition, request, response });

                const controller = new RequisitionsV2Controller();

              await templateService.apiHandler({
                methodName: 'getRequisition',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsRequisitionsV2Controller_setOfferRequisitionItems: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"SetOfferRequisitionItemsRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/requisitions/offer-items',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(RequisitionsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(RequisitionsV2Controller.prototype.setOfferRequisitionItems)),

            async function RequisitionsV2Controller_setOfferRequisitionItems(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsRequisitionsV2Controller_setOfferRequisitionItems, request, response });

                const controller = new RequisitionsV2Controller();

              await templateService.apiHandler({
                methodName: 'setOfferRequisitionItems',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsRequisitionsV2Controller_getOfferRequisitionItems: Record<string, TsoaRoute.ParameterSchema> = {
                offerId: {"in":"path","name":"offerId","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/requisitions/offer-items/:offerId',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(RequisitionsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(RequisitionsV2Controller.prototype.getOfferRequisitionItems)),

            async function RequisitionsV2Controller_getOfferRequisitionItems(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsRequisitionsV2Controller_getOfferRequisitionItems, request, response });

                const controller = new RequisitionsV2Controller();

              await templateService.apiHandler({
                methodName: 'getOfferRequisitionItems',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsPublicApiTokensController_getPublicApiTokenOptions: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/public-api-tokens/options',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(PublicApiTokensController)),
            ...(fetchMiddlewares<RequestHandler>(PublicApiTokensController.prototype.getPublicApiTokenOptions)),

            async function PublicApiTokensController_getPublicApiTokenOptions(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsPublicApiTokensController_getPublicApiTokenOptions, request, response });

                const controller = new PublicApiTokensController();

              await templateService.apiHandler({
                methodName: 'getPublicApiTokenOptions',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsPublicApiTokensController_listPublicApiTokens: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/public-api-tokens',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(PublicApiTokensController)),
            ...(fetchMiddlewares<RequestHandler>(PublicApiTokensController.prototype.listPublicApiTokens)),

            async function PublicApiTokensController_listPublicApiTokens(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsPublicApiTokensController_listPublicApiTokens, request, response });

                const controller = new PublicApiTokensController();

              await templateService.apiHandler({
                methodName: 'listPublicApiTokens',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsPublicApiTokensController_createPublicApiToken: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"CreatePublicApiTokenRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/public-api-tokens',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(PublicApiTokensController)),
            ...(fetchMiddlewares<RequestHandler>(PublicApiTokensController.prototype.createPublicApiToken)),

            async function PublicApiTokensController_createPublicApiToken(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsPublicApiTokensController_createPublicApiToken, request, response });

                const controller = new PublicApiTokensController();

              await templateService.apiHandler({
                methodName: 'createPublicApiToken',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsPublicApiTokensController_revokePublicApiToken: Record<string, TsoaRoute.ParameterSchema> = {
                tokenId: {"in":"path","name":"tokenId","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/public-api-tokens/:tokenId/revoke',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(PublicApiTokensController)),
            ...(fetchMiddlewares<RequestHandler>(PublicApiTokensController.prototype.revokePublicApiToken)),

            async function PublicApiTokensController_revokePublicApiToken(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsPublicApiTokensController_revokePublicApiToken, request, response });

                const controller = new PublicApiTokensController();

              await templateService.apiHandler({
                methodName: 'revokePublicApiToken',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsPriceAlertsV2Controller_getPriceAlertPreferences: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/price-alerts/preferences',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(PriceAlertsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(PriceAlertsV2Controller.prototype.getPriceAlertPreferences)),

            async function PriceAlertsV2Controller_getPriceAlertPreferences(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsPriceAlertsV2Controller_getPriceAlertPreferences, request, response });

                const controller = new PriceAlertsV2Controller();

              await templateService.apiHandler({
                methodName: 'getPriceAlertPreferences',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsPriceAlertsV2Controller_updatePriceAlertPreferences: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"UpdatePriceAlertPreferencesRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.put('/price-alerts/preferences',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(PriceAlertsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(PriceAlertsV2Controller.prototype.updatePriceAlertPreferences)),

            async function PriceAlertsV2Controller_updatePriceAlertPreferences(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsPriceAlertsV2Controller_updatePriceAlertPreferences, request, response });

                const controller = new PriceAlertsV2Controller();

              await templateService.apiHandler({
                methodName: 'updatePriceAlertPreferences',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsOrdersV2Controller_getOrderDetail: Record<string, TsoaRoute.ParameterSchema> = {
                orderId: {"in":"path","name":"orderId","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/orders/:orderId',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(OrdersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(OrdersV2Controller.prototype.getOrderDetail)),

            async function OrdersV2Controller_getOrderDetail(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsOrdersV2Controller_getOrderDetail, request, response });

                const controller = new OrdersV2Controller();

              await templateService.apiHandler({
                methodName: 'getOrderDetail',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsOrdersV2Controller_getOrders: Record<string, TsoaRoute.ParameterSchema> = {
                status: {"in":"query","name":"status","dataType":"union","subSchemas":[{"dataType":"enum","enums":["not-started"]},{"dataType":"enum","enums":["in-progress"]},{"dataType":"enum","enums":["fulfilled"]},{"dataType":"enum","enums":["cancelled"]}]},
                role: {"in":"query","name":"role","dataType":"union","subSchemas":[{"dataType":"enum","enums":["buyer"]},{"dataType":"enum","enums":["customer"]},{"dataType":"enum","enums":["seller"]}]},
                quality_tier_min: {"in":"query","name":"quality_tier_min","dataType":"double"},
                quality_tier_max: {"in":"query","name":"quality_tier_max","dataType":"double"},
                page: {"in":"query","name":"page","dataType":"double"},
                page_size: {"in":"query","name":"page_size","dataType":"double"},
                sort_by: {"in":"query","name":"sort_by","dataType":"union","subSchemas":[{"dataType":"enum","enums":["created_at"]},{"dataType":"enum","enums":["updated_at"]},{"dataType":"enum","enums":["total_price"]}]},
                sort_order: {"in":"query","name":"sort_order","dataType":"union","subSchemas":[{"dataType":"enum","enums":["asc"]},{"dataType":"enum","enums":["desc"]}]},
                request: {"in":"request","name":"request","dataType":"object"},
                shop_id: {"in":"query","name":"shop_id","dataType":"string"},
                updated_since: {"in":"query","name":"updated_since","dataType":"datetime"},
        };
        app.get('/orders',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(OrdersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(OrdersV2Controller.prototype.getOrders)),

            async function OrdersV2Controller_getOrders(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsOrdersV2Controller_getOrders, request, response });

                const controller = new OrdersV2Controller();

              await templateService.apiHandler({
                methodName: 'getOrders',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsOrdersV2Controller_getOrdersByListing: Record<string, TsoaRoute.ParameterSchema> = {
                listingId: {"in":"path","name":"listingId","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/orders/by-listing/:listingId',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(OrdersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(OrdersV2Controller.prototype.getOrdersByListing)),

            async function OrdersV2Controller_getOrdersByListing(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsOrdersV2Controller_getOrdersByListing, request, response });

                const controller = new OrdersV2Controller();

              await templateService.apiHandler({
                methodName: 'getOrdersByListing',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsOrderAllocationsV2Controller_getOrderAllocations: Record<string, TsoaRoute.ParameterSchema> = {
                orderId: {"in":"path","name":"orderId","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/orders/:orderId/allocations',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(OrderAllocationsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(OrderAllocationsV2Controller.prototype.getOrderAllocations)),

            async function OrderAllocationsV2Controller_getOrderAllocations(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsOrderAllocationsV2Controller_getOrderAllocations, request, response });

                const controller = new OrderAllocationsV2Controller();

              await templateService.apiHandler({
                methodName: 'getOrderAllocations',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsOrderAllocationsV2Controller_autoAllocateOrderStock: Record<string, TsoaRoute.ParameterSchema> = {
                orderId: {"in":"path","name":"orderId","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/orders/:orderId/allocations/auto',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(OrderAllocationsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(OrderAllocationsV2Controller.prototype.autoAllocateOrderStock)),

            async function OrderAllocationsV2Controller_autoAllocateOrderStock(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsOrderAllocationsV2Controller_autoAllocateOrderStock, request, response });

                const controller = new OrderAllocationsV2Controller();

              await templateService.apiHandler({
                methodName: 'autoAllocateOrderStock',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsOrderAllocationsV2Controller_manualAllocateOrderStock: Record<string, TsoaRoute.ParameterSchema> = {
                orderId: {"in":"path","name":"orderId","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"ManualOrderAllocationRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/orders/:orderId/allocations/manual',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(OrderAllocationsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(OrderAllocationsV2Controller.prototype.manualAllocateOrderStock)),

            async function OrderAllocationsV2Controller_manualAllocateOrderStock(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsOrderAllocationsV2Controller_manualAllocateOrderStock, request, response });

                const controller = new OrderAllocationsV2Controller();

              await templateService.apiHandler({
                methodName: 'manualAllocateOrderStock',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsOrderAllocationsV2Controller_releaseOrderStock: Record<string, TsoaRoute.ParameterSchema> = {
                orderId: {"in":"path","name":"orderId","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"ReleaseOrderAllocationsRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/orders/:orderId/allocations/release',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(OrderAllocationsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(OrderAllocationsV2Controller.prototype.releaseOrderStock)),

            async function OrderAllocationsV2Controller_releaseOrderStock(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsOrderAllocationsV2Controller_releaseOrderStock, request, response });

                const controller = new OrderAllocationsV2Controller();

              await templateService.apiHandler({
                methodName: 'releaseOrderStock',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsOnboardingV2Controller_getOnboardingStatus: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/onboarding/status',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(OnboardingV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(OnboardingV2Controller.prototype.getOnboardingStatus)),

            async function OnboardingV2Controller_getOnboardingStatus(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsOnboardingV2Controller_getOnboardingStatus, request, response });

                const controller = new OnboardingV2Controller();

              await templateService.apiHandler({
                methodName: 'getOnboardingStatus',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsOnboardingV2Controller_completeOnboarding: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/onboarding/complete',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(OnboardingV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(OnboardingV2Controller.prototype.completeOnboarding)),

            async function OnboardingV2Controller_completeOnboarding(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsOnboardingV2Controller_completeOnboarding, request, response });

                const controller = new OnboardingV2Controller();

              await templateService.apiHandler({
                methodName: 'completeOnboarding',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsOffersV2Controller_searchOffers: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                role: {"in":"query","name":"role","dataType":"union","subSchemas":[{"dataType":"enum","enums":["customer"]},{"dataType":"enum","enums":["seller"]}]},
                status: {"in":"query","name":"status","dataType":"union","subSchemas":[{"dataType":"enum","enums":["active"]},{"dataType":"enum","enums":["closed"]}]},
                page: {"in":"query","name":"page","dataType":"double"},
                page_size: {"in":"query","name":"page_size","dataType":"double"},
        };
        app.get('/offers/search',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(OffersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(OffersV2Controller.prototype.searchOffers)),

            async function OffersV2Controller_searchOffers(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsOffersV2Controller_searchOffers, request, response });

                const controller = new OffersV2Controller();

              await templateService.apiHandler({
                methodName: 'searchOffers',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsOffersV2Controller_getOfferSession: Record<string, TsoaRoute.ParameterSchema> = {
                sessionId: {"in":"path","name":"sessionId","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/offers/:sessionId',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(OffersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(OffersV2Controller.prototype.getOfferSession)),

            async function OffersV2Controller_getOfferSession(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsOffersV2Controller_getOfferSession, request, response });

                const controller = new OffersV2Controller();

              await templateService.apiHandler({
                methodName: 'getOfferSession',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsNotificationPreferencesV2Controller_getNotificationPreferences: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                contractor_id: {"in":"query","name":"contractor_id","dataType":"string"},
        };
        app.get('/notification-preferences',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(NotificationPreferencesV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(NotificationPreferencesV2Controller.prototype.getNotificationPreferences)),

            async function NotificationPreferencesV2Controller_getNotificationPreferences(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsNotificationPreferencesV2Controller_getNotificationPreferences, request, response });

                const controller = new NotificationPreferencesV2Controller();

              await templateService.apiHandler({
                methodName: 'getNotificationPreferences',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsNotificationPreferencesV2Controller_updateNotificationPreferences: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"UpdateNotificationPreferencesRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.put('/notification-preferences',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(NotificationPreferencesV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(NotificationPreferencesV2Controller.prototype.updateNotificationPreferences)),

            async function NotificationPreferencesV2Controller_updateNotificationPreferences(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsNotificationPreferencesV2Controller_updateNotificationPreferences, request, response });

                const controller = new NotificationPreferencesV2Controller();

              await templateService.apiHandler({
                methodName: 'updateNotificationPreferences',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsNotificationPreferencesV2Controller_updateNotificationOrgMute: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"UpdateNotificationOrgMuteRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.put('/notification-preferences/mute',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(NotificationPreferencesV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(NotificationPreferencesV2Controller.prototype.updateNotificationOrgMute)),

            async function NotificationPreferencesV2Controller_updateNotificationOrgMute(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsNotificationPreferencesV2Controller_updateNotificationOrgMute, request, response });

                const controller = new NotificationPreferencesV2Controller();

              await templateService.apiHandler({
                methodName: 'updateNotificationOrgMute',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsNotificationPreferencesV2Controller_getDiscordReachability: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/notification-preferences/discord-reachability',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(NotificationPreferencesV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(NotificationPreferencesV2Controller.prototype.getDiscordReachability)),

            async function NotificationPreferencesV2Controller_getDiscordReachability(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsNotificationPreferencesV2Controller_getDiscordReachability, request, response });

                const controller = new NotificationPreferencesV2Controller();

              await templateService.apiHandler({
                methodName: 'getDiscordReachability',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsMfaController_getMfaStatus: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/auth/mfa/status',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(MfaController)),
            ...(fetchMiddlewares<RequestHandler>(MfaController.prototype.getMfaStatus)),

            async function MfaController_getMfaStatus(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsMfaController_getMfaStatus, request, response });

                const controller = new MfaController();

              await templateService.apiHandler({
                methodName: 'getMfaStatus',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsMfaController_startTotpEnrollment: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                body: {"in":"body","name":"body","required":true,"ref":"TotpEnrollRequest"},
        };
        app.post('/auth/mfa/totp/enroll',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(MfaController)),
            ...(fetchMiddlewares<RequestHandler>(MfaController.prototype.startTotpEnrollment)),

            async function MfaController_startTotpEnrollment(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsMfaController_startTotpEnrollment, request, response });

                const controller = new MfaController();

              await templateService.apiHandler({
                methodName: 'startTotpEnrollment',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsMfaController_confirmTotpEnrollment: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                body: {"in":"body","name":"body","required":true,"ref":"TotpConfirmRequest"},
        };
        app.post('/auth/mfa/totp/confirm',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(MfaController)),
            ...(fetchMiddlewares<RequestHandler>(MfaController.prototype.confirmTotpEnrollment)),

            async function MfaController_confirmTotpEnrollment(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsMfaController_confirmTotpEnrollment, request, response });

                const controller = new MfaController();

              await templateService.apiHandler({
                methodName: 'confirmTotpEnrollment',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsMfaController_verifyMfa: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                body: {"in":"body","name":"body","required":true,"ref":"MfaVerifyRequest"},
        };
        app.post('/auth/mfa/verify',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(MfaController)),
            ...(fetchMiddlewares<RequestHandler>(MfaController.prototype.verifyMfa)),

            async function MfaController_verifyMfa(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsMfaController_verifyMfa, request, response });

                const controller = new MfaController();

              await templateService.apiHandler({
                methodName: 'verifyMfa',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsMfaController_regenerateMfaRecoveryCodes: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/auth/mfa/recovery-codes/regenerate',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(MfaController)),
            ...(fetchMiddlewares<RequestHandler>(MfaController.prototype.regenerateMfaRecoveryCodes)),

            async function MfaController_regenerateMfaRecoveryCodes(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsMfaController_regenerateMfaRecoveryCodes, request, response });

                const controller = new MfaController();

              await templateService.apiHandler({
                methodName: 'regenerateMfaRecoveryCodes',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsMfaController_removeMfaFactor: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                factorId: {"in":"path","name":"factorId","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"MfaReauthRequest"},
        };
        app.delete('/auth/mfa/factors/:factorId',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(MfaController)),
            ...(fetchMiddlewares<RequestHandler>(MfaController.prototype.removeMfaFactor)),

            async function MfaController_removeMfaFactor(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsMfaController_removeMfaFactor, request, response });

                const controller = new MfaController();

              await templateService.apiHandler({
                methodName: 'removeMfaFactor',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminMfaController_resetUserMfa: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                username: {"in":"path","name":"username","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"MfaResetRequest"},
        };
        app.post('/admin/mfa/users/:username/reset',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminMfaController)),
            ...(fetchMiddlewares<RequestHandler>(AdminMfaController.prototype.resetUserMfa)),

            async function AdminMfaController_resetUserMfa(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminMfaController_resetUserMfa, request, response });

                const controller = new AdminMfaController();

              await templateService.apiHandler({
                methodName: 'resetUserMfa',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsWipeRelistV2Controller_getWipeRelist: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                shop_id: {"in":"query","name":"shop_id","dataType":"string"},
        };
        app.get('/wipe-relist',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(WipeRelistV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(WipeRelistV2Controller.prototype.getWipeRelist)),

            async function WipeRelistV2Controller_getWipeRelist(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsWipeRelistV2Controller_getWipeRelist, request, response });

                const controller = new WipeRelistV2Controller();

              await templateService.apiHandler({
                methodName: 'getWipeRelist',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsWipeRelistV2Controller_relistWipe: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                body: {"in":"body","name":"body","required":true,"ref":"WipeRelistRequest"},
        };
        app.post('/wipe-relist',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(WipeRelistV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(WipeRelistV2Controller.prototype.relistWipe)),

            async function WipeRelistV2Controller_relistWipe(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsWipeRelistV2Controller_relistWipe, request, response });

                const controller = new WipeRelistV2Controller();

              await templateService.apiHandler({
                methodName: 'relistWipe',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsStillSellingController_getStillSellingAction: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                token: {"in":"path","name":"token","required":true,"dataType":"string"},
        };
        app.get('/still-selling/:token',
            ...(fetchMiddlewares<RequestHandler>(StillSellingController)),
            ...(fetchMiddlewares<RequestHandler>(StillSellingController.prototype.getStillSellingAction)),

            async function StillSellingController_getStillSellingAction(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsStillSellingController_getStillSellingAction, request, response });

                const controller = new StillSellingController();

              await templateService.apiHandler({
                methodName: 'getStillSellingAction',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsStillSellingController_confirmStillSellingAction: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                token: {"in":"path","name":"token","required":true,"dataType":"string"},
        };
        app.post('/still-selling/:token',
            ...(fetchMiddlewares<RequestHandler>(StillSellingController)),
            ...(fetchMiddlewares<RequestHandler>(StillSellingController.prototype.confirmStillSellingAction)),

            async function StillSellingController_confirmStillSellingAction(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsStillSellingController_confirmStillSellingAction, request, response });

                const controller = new StillSellingController();

              await templateService.apiHandler({
                methodName: 'confirmStillSellingAction',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsStillSellingController_sendStillSellingFeedback: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                token: {"in":"path","name":"token","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"StillSellingFeedbackRequest"},
        };
        app.post('/still-selling/:token/feedback',
            ...(fetchMiddlewares<RequestHandler>(StillSellingController)),
            ...(fetchMiddlewares<RequestHandler>(StillSellingController.prototype.sendStillSellingFeedback)),

            async function StillSellingController_sendStillSellingFeedback(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsStillSellingController_sendStillSellingFeedback, request, response });

                const controller = new StillSellingController();

              await templateService.apiHandler({
                methodName: 'sendStillSellingFeedback',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsListingsV2Controller_createListing: Record<string, TsoaRoute.ParameterSchema> = {
                requestBody: {"in":"body","name":"requestBody","required":true,"ref":"CreateListingRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/listings',
            authenticateMiddleware([{"verified":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ListingsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ListingsV2Controller.prototype.createListing)),

            async function ListingsV2Controller_createListing(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsListingsV2Controller_createListing, request, response });

                const controller = new ListingsV2Controller();

              await templateService.apiHandler({
                methodName: 'createListing',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsListingsV2Controller_searchListings: Record<string, TsoaRoute.ParameterSchema> = {
                text: {"in":"query","name":"text","dataType":"string"},
                game_item_id: {"in":"query","name":"game_item_id","dataType":"string"},
                quality_tier_min: {"in":"query","name":"quality_tier_min","dataType":"double"},
                quality_tier_max: {"in":"query","name":"quality_tier_max","dataType":"double"},
                quality_value_min: {"in":"query","name":"quality_value_min","dataType":"double"},
                quality_value_max: {"in":"query","name":"quality_value_max","dataType":"double"},
                price_min: {"in":"query","name":"price_min","dataType":"double"},
                price_max: {"in":"query","name":"price_max","dataType":"double"},
                page: {"in":"query","name":"page","dataType":"double"},
                page_size: {"in":"query","name":"page_size","dataType":"double"},
                item_type: {"in":"query","name":"item_type","dataType":"string"},
                quantity_min: {"in":"query","name":"quantity_min","dataType":"double"},
                status: {"in":"query","name":"status","dataType":"union","subSchemas":[{"dataType":"enum","enums":["active"]},{"dataType":"enum","enums":["inactive"]},{"dataType":"enum","enums":["sold"]},{"dataType":"enum","enums":["expired"]},{"dataType":"enum","enums":["cancelled"]}]},
                sort_by: {"in":"query","name":"sort_by","dataType":"union","subSchemas":[{"dataType":"enum","enums":["created_at"]},{"dataType":"enum","enums":["updated_at"]},{"dataType":"enum","enums":["price"]},{"dataType":"enum","enums":["quality"]},{"dataType":"enum","enums":["shop_rating"]},{"dataType":"enum","enums":["quantity"]}]},
                sort_order: {"in":"query","name":"sort_order","dataType":"union","subSchemas":[{"dataType":"enum","enums":["asc"]},{"dataType":"enum","enums":["desc"]}]},
                language_codes: {"in":"query","name":"language_codes","dataType":"string"},
                listing_type: {"in":"query","name":"listing_type","dataType":"union","subSchemas":[{"dataType":"enum","enums":["single"]},{"dataType":"enum","enums":["bundle"]},{"dataType":"enum","enums":["bulk"]}]},
                shop_slug: {"in":"query","name":"shop_slug","dataType":"string"},
                pickup_method: {"in":"query","name":"pickup_method","dataType":"union","subSchemas":[{"dataType":"enum","enums":["delivery"]},{"dataType":"enum","enums":["pickup"]},{"dataType":"enum","enums":["any"]}]},
                in_stock: {"in":"query","name":"in_stock","dataType":"boolean"},
                has_photos: {"in":"query","name":"has_photos","dataType":"boolean"},
                bulk_discount: {"in":"query","name":"bulk_discount","dataType":"boolean"},
                include_unlisted: {"in":"query","name":"include_unlisted","dataType":"boolean"},
                request: {"in":"request","name":"request","dataType":"object"},
                org: {"in":"query","name":"org","dataType":"string"},
        };
        app.get('/listings/search',
            ...(fetchMiddlewares<RequestHandler>(ListingsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ListingsV2Controller.prototype.searchListings)),

            async function ListingsV2Controller_searchListings(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsListingsV2Controller_searchListings, request, response });

                const controller = new ListingsV2Controller();

              await templateService.apiHandler({
                methodName: 'searchListings',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsListingsV2Controller_getMyListings: Record<string, TsoaRoute.ParameterSchema> = {
                status: {"in":"query","name":"status","dataType":"union","subSchemas":[{"dataType":"enum","enums":["active"]},{"dataType":"enum","enums":["inactive"]},{"dataType":"enum","enums":["sold"]},{"dataType":"enum","enums":["expired"]},{"dataType":"enum","enums":["cancelled"]}]},
                page: {"in":"query","name":"page","dataType":"double"},
                page_size: {"in":"query","name":"page_size","dataType":"double"},
                sort_by: {"in":"query","name":"sort_by","dataType":"union","subSchemas":[{"dataType":"enum","enums":["created_at"]},{"dataType":"enum","enums":["updated_at"]},{"dataType":"enum","enums":["price"]},{"dataType":"enum","enums":["quantity"]}]},
                sort_order: {"in":"query","name":"sort_order","dataType":"union","subSchemas":[{"dataType":"enum","enums":["asc"]},{"dataType":"enum","enums":["desc"]}]},
                spectrum_id: {"in":"query","name":"spectrum_id","dataType":"string"},
                shop_id: {"in":"query","name":"shop_id","dataType":"string"},
                request: {"in":"request","name":"request","dataType":"object"},
                updated_since: {"in":"query","name":"updated_since","dataType":"datetime"},
        };
        app.get('/listings/mine',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ListingsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ListingsV2Controller.prototype.getMyListings)),

            async function ListingsV2Controller_getMyListings(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsListingsV2Controller_getMyListings, request, response });

                const controller = new ListingsV2Controller();

              await templateService.apiHandler({
                methodName: 'getMyListings',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsListingsV2Controller_getInventorySummary: Record<string, TsoaRoute.ParameterSchema> = {
                spectrum_id: {"in":"query","name":"spectrum_id","dataType":"string"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/listings/inventory-summary',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ListingsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ListingsV2Controller.prototype.getInventorySummary)),

            async function ListingsV2Controller_getInventorySummary(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsListingsV2Controller_getInventorySummary, request, response });

                const controller = new ListingsV2Controller();

              await templateService.apiHandler({
                methodName: 'getInventorySummary',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsListingsV2Controller_getListingDetail: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/listings/:id',
            ...(fetchMiddlewares<RequestHandler>(ListingsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ListingsV2Controller.prototype.getListingDetail)),

            async function ListingsV2Controller_getListingDetail(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsListingsV2Controller_getListingDetail, request, response });

                const controller = new ListingsV2Controller();

              await templateService.apiHandler({
                methodName: 'getListingDetail',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsListingsV2Controller_updateListing: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
                requestBody: {"in":"body","name":"requestBody","required":true,"ref":"UpdateListingRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.put('/listings/:id',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ListingsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ListingsV2Controller.prototype.updateListing)),

            async function ListingsV2Controller_updateListing(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsListingsV2Controller_updateListing, request, response });

                const controller = new ListingsV2Controller();

              await templateService.apiHandler({
                methodName: 'updateListing',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsListingsV2Controller_refreshListing: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/listings/:id/refresh',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ListingsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ListingsV2Controller.prototype.refreshListing)),

            async function ListingsV2Controller_refreshListing(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsListingsV2Controller_refreshListing, request, response });

                const controller = new ListingsV2Controller();

              await templateService.apiHandler({
                methodName: 'refreshListing',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsListingsV2Controller_deleteListing: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.delete('/listings/:id',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ListingsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ListingsV2Controller.prototype.deleteListing)),

            async function ListingsV2Controller_deleteListing(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsListingsV2Controller_deleteListing, request, response });

                const controller = new ListingsV2Controller();

              await templateService.apiHandler({
                methodName: 'deleteListing',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsListingsV2Controller_trackView: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/listings/:id/views',
            ...(fetchMiddlewares<RequestHandler>(ListingsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ListingsV2Controller.prototype.trackView)),

            async function ListingsV2Controller_trackView(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsListingsV2Controller_trackView, request, response });

                const controller = new ListingsV2Controller();

              await templateService.apiHandler({
                methodName: 'trackView',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsListingsV2Controller_uploadPhotos: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/listings/:id/photos',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ListingsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ListingsV2Controller.prototype.uploadPhotos)),

            async function ListingsV2Controller_uploadPhotos(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsListingsV2Controller_uploadPhotos, request, response });

                const controller = new ListingsV2Controller();

              await templateService.apiHandler({
                methodName: 'uploadPhotos',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsListingsV2Controller_importFromUex: Record<string, TsoaRoute.ParameterSchema> = {
                requestBody: {"in":"body","name":"requestBody","required":true,"dataType":"nestedObjectLiteral","nestedProperties":{"confirm":{"dataType":"boolean"},"listings":{"dataType":"array","array":{"dataType":"nestedObjectLiteral","nestedProperties":{"source":{"dataType":"string"},"location":{"dataType":"string"},"durability":{"dataType":"double"},"quality":{"dataType":"double"},"quantity":{"dataType":"double","required":true},"price":{"dataType":"double","required":true},"description":{"dataType":"string","required":true},"title":{"dataType":"string","required":true}}}},"shop_id":{"dataType":"string","required":true},"uex_username":{"dataType":"string","required":true}}},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/listings/import-uex',
            authenticateMiddleware([{"verified":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ListingsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ListingsV2Controller.prototype.importFromUex)),

            async function ListingsV2Controller_importFromUex(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsListingsV2Controller_importFromUex, request, response });

                const controller = new ListingsV2Controller();

              await templateService.apiHandler({
                methodName: 'importFromUex',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsInventoryV2Controller_getInventory: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                game_item_id: {"in":"query","name":"game_item_id","dataType":"string"},
                listing_id: {"in":"query","name":"listing_id","dataType":"string"},
                listed: {"in":"query","name":"listed","dataType":"boolean"},
                page: {"in":"query","name":"page","dataType":"double"},
                page_size: {"in":"query","name":"page_size","dataType":"double"},
        };
        app.get('/inventory',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(InventoryV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(InventoryV2Controller.prototype.getInventory)),

            async function InventoryV2Controller_getInventory(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsInventoryV2Controller_getInventory, request, response });

                const controller = new InventoryV2Controller();

              await templateService.apiHandler({
                methodName: 'getInventory',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsInventoryV2Controller_createInventoryLot: Record<string, TsoaRoute.ParameterSchema> = {
                requestBody: {"in":"body","name":"requestBody","required":true,"ref":"CreateInventoryLotRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/inventory',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(InventoryV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(InventoryV2Controller.prototype.createInventoryLot)),

            async function InventoryV2Controller_createInventoryLot(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsInventoryV2Controller_createInventoryLot, request, response });

                const controller = new InventoryV2Controller();

              await templateService.apiHandler({
                methodName: 'createInventoryLot',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsInventoryV2Controller_linkToListing: Record<string, TsoaRoute.ParameterSchema> = {
                lotId: {"in":"path","name":"lotId","required":true,"dataType":"string"},
                requestBody: {"in":"body","name":"requestBody","required":true,"ref":"LinkToListingRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/inventory/:lotId/list',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(InventoryV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(InventoryV2Controller.prototype.linkToListing)),

            async function InventoryV2Controller_linkToListing(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsInventoryV2Controller_linkToListing, request, response });

                const controller = new InventoryV2Controller();

              await templateService.apiHandler({
                methodName: 'linkToListing',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsInventoryV2Controller_unlinkFromListing: Record<string, TsoaRoute.ParameterSchema> = {
                lotId: {"in":"path","name":"lotId","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/inventory/:lotId/unlist',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(InventoryV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(InventoryV2Controller.prototype.unlinkFromListing)),

            async function InventoryV2Controller_unlinkFromListing(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsInventoryV2Controller_unlinkFromListing, request, response });

                const controller = new InventoryV2Controller();

              await templateService.apiHandler({
                methodName: 'unlinkFromListing',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsInventoryV2Controller_deleteInventoryLot: Record<string, TsoaRoute.ParameterSchema> = {
                lotId: {"in":"path","name":"lotId","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.delete('/inventory/:lotId',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(InventoryV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(InventoryV2Controller.prototype.deleteInventoryLot)),

            async function InventoryV2Controller_deleteInventoryLot(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsInventoryV2Controller_deleteInventoryLot, request, response });

                const controller = new InventoryV2Controller();

              await templateService.apiHandler({
                methodName: 'deleteInventoryLot',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsScmdbSyncController_ingestWebhook: Record<string, TsoaRoute.ParameterSchema> = {
                token: {"in":"path","name":"token","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/integrations/scmdb/ingest/:token',
            ...(fetchMiddlewares<RequestHandler>(ScmdbSyncController)),
            ...(fetchMiddlewares<RequestHandler>(ScmdbSyncController.prototype.ingestWebhook)),

            async function ScmdbSyncController_ingestWebhook(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsScmdbSyncController_ingestWebhook, request, response });

                const controller = new ScmdbSyncController();

              await templateService.apiHandler({
                methodName: 'ingestWebhook',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsScmdbSyncController_getConnectionStatus: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/integrations/scmdb/status',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ScmdbSyncController)),
            ...(fetchMiddlewares<RequestHandler>(ScmdbSyncController.prototype.getConnectionStatus)),

            async function ScmdbSyncController_getConnectionStatus(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsScmdbSyncController_getConnectionStatus, request, response });

                const controller = new ScmdbSyncController();

              await templateService.apiHandler({
                methodName: 'getConnectionStatus',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsScmdbSyncController_connect: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/integrations/scmdb/connect',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ScmdbSyncController)),
            ...(fetchMiddlewares<RequestHandler>(ScmdbSyncController.prototype.connect)),

            async function ScmdbSyncController_connect(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsScmdbSyncController_connect, request, response });

                const controller = new ScmdbSyncController();

              await templateService.apiHandler({
                methodName: 'connect',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsScmdbSyncController_regenerate: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/integrations/scmdb/regenerate',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ScmdbSyncController)),
            ...(fetchMiddlewares<RequestHandler>(ScmdbSyncController.prototype.regenerate)),

            async function ScmdbSyncController_regenerate(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsScmdbSyncController_regenerate, request, response });

                const controller = new ScmdbSyncController();

              await templateService.apiHandler({
                methodName: 'regenerate',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsScmdbSyncController_disconnect: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.delete('/integrations/scmdb/disconnect',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ScmdbSyncController)),
            ...(fetchMiddlewares<RequestHandler>(ScmdbSyncController.prototype.disconnect)),

            async function ScmdbSyncController_disconnect(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsScmdbSyncController_disconnect, request, response });

                const controller = new ScmdbSyncController();

              await templateService.apiHandler({
                methodName: 'disconnect',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsImportJobsV2Controller_startImport: Record<string, TsoaRoute.ParameterSchema> = {
                source: {"in":"path","name":"source","required":true,"ref":"ImportSource"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/admin/imports/:source',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ImportJobsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ImportJobsV2Controller.prototype.startImport)),

            async function ImportJobsV2Controller_startImport(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsImportJobsV2Controller_startImport, request, response });

                const controller = new ImportJobsV2Controller();

              await templateService.apiHandler({
                methodName: 'startImport',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsImportJobsV2Controller_getJobStatus: Record<string, TsoaRoute.ParameterSchema> = {
                jobId: {"in":"path","name":"jobId","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/admin/imports/:jobId',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ImportJobsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ImportJobsV2Controller.prototype.getJobStatus)),

            async function ImportJobsV2Controller_getJobStatus(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsImportJobsV2Controller_getJobStatus, request, response });

                const controller = new ImportJobsV2Controller();

              await templateService.apiHandler({
                methodName: 'getJobStatus',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsImportJobsV2Controller_listJobs: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/admin/imports',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ImportJobsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ImportJobsV2Controller.prototype.listJobs)),

            async function ImportJobsV2Controller_listJobs(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsImportJobsV2Controller_listJobs, request, response });

                const controller = new ImportJobsV2Controller();

              await templateService.apiHandler({
                methodName: 'listJobs',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsImagesV2Controller_uploadImage: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/images/upload',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ImagesV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ImagesV2Controller.prototype.uploadImage)),

            async function ImagesV2Controller_uploadImage(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsImagesV2Controller_uploadImage, request, response });

                const controller = new ImagesV2Controller();

              await templateService.apiHandler({
                methodName: 'uploadImage',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsHintsV2Controller_getDismissedHints: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/hints/dismissed',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(HintsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(HintsV2Controller.prototype.getDismissedHints)),

            async function HintsV2Controller_getDismissedHints(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsHintsV2Controller_getDismissedHints, request, response });

                const controller = new HintsV2Controller();

              await templateService.apiHandler({
                methodName: 'getDismissedHints',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsHintsV2Controller_clearDismissedHints: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.delete('/hints/dismissed',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(HintsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(HintsV2Controller.prototype.clearDismissedHints)),

            async function HintsV2Controller_clearDismissedHints(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsHintsV2Controller_clearDismissedHints, request, response });

                const controller = new HintsV2Controller();

              await templateService.apiHandler({
                methodName: 'clearDismissedHints',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsHintsV2Controller_dismissHint: Record<string, TsoaRoute.ParameterSchema> = {
                hint_key: {"in":"path","name":"hint_key","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.put('/hints/dismissed/:hint_key',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(HintsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(HintsV2Controller.prototype.dismissHint)),

            async function HintsV2Controller_dismissHint(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsHintsV2Controller_dismissHint, request, response });

                const controller = new HintsV2Controller();

              await templateService.apiHandler({
                methodName: 'dismissHint',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsHealthController_getHealth: Record<string, TsoaRoute.ParameterSchema> = {
        };
        app.get('/health',
            ...(fetchMiddlewares<RequestHandler>(HealthController)),
            ...(fetchMiddlewares<RequestHandler>(HealthController.prototype.getHealth)),

            async function HealthController_getHealth(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsHealthController_getHealth, request, response });

                const controller = new HealthController();

              await templateService.apiHandler({
                methodName: 'getHealth',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsGameItemsV2Controller_searchGameItems: Record<string, TsoaRoute.ParameterSchema> = {
                query: {"in":"query","name":"query","dataType":"string"},
                limit: {"in":"query","name":"limit","dataType":"double"},
        };
        app.get('/game-items/search',
            ...(fetchMiddlewares<RequestHandler>(GameItemsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(GameItemsV2Controller.prototype.searchGameItems)),

            async function GameItemsV2Controller_searchGameItems(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsGameItemsV2Controller_searchGameItems, request, response });

                const controller = new GameItemsV2Controller();

              await templateService.apiHandler({
                methodName: 'searchGameItems',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsGameItemsV2Controller_getMarketPrices: Record<string, TsoaRoute.ParameterSchema> = {
                ids: {"in":"query","name":"ids","required":true,"dataType":"string"},
        };
        app.get('/game-items/market-prices',
            ...(fetchMiddlewares<RequestHandler>(GameItemsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(GameItemsV2Controller.prototype.getMarketPrices)),

            async function GameItemsV2Controller_getMarketPrices(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsGameItemsV2Controller_getMarketPrices, request, response });

                const controller = new GameItemsV2Controller();

              await templateService.apiHandler({
                methodName: 'getMarketPrices',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsGameItemsV2Controller_getPriceStats: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
        };
        app.get('/game-items/:id/price-stats',
            ...(fetchMiddlewares<RequestHandler>(GameItemsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(GameItemsV2Controller.prototype.getPriceStats)),

            async function GameItemsV2Controller_getPriceStats(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsGameItemsV2Controller_getPriceStats, request, response });

                const controller = new GameItemsV2Controller();

              await templateService.apiHandler({
                methodName: 'getPriceStats',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsGameItemsV2Controller_getAcquisition: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
        };
        app.get('/game-items/:id/acquisition',
            ...(fetchMiddlewares<RequestHandler>(GameItemsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(GameItemsV2Controller.prototype.getAcquisition)),

            async function GameItemsV2Controller_getAcquisition(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsGameItemsV2Controller_getAcquisition, request, response });

                const controller = new GameItemsV2Controller();

              await templateService.apiHandler({
                methodName: 'getAcquisition',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsGameItemsV2Controller_getCategories: Record<string, TsoaRoute.ParameterSchema> = {
        };
        app.get('/game-items/categories',
            ...(fetchMiddlewares<RequestHandler>(GameItemsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(GameItemsV2Controller.prototype.getCategories)),

            async function GameItemsV2Controller_getCategories(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsGameItemsV2Controller_getCategories, request, response });

                const controller = new GameItemsV2Controller();

              await templateService.apiHandler({
                methodName: 'getCategories',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsGameItemsV2Controller_getListings: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
                quality_tier: {"in":"query","name":"quality_tier","dataType":"double"},
                sort_by: {"in":"query","name":"sort_by","dataType":"union","subSchemas":[{"dataType":"enum","enums":["price"]},{"dataType":"enum","enums":["quality"]},{"dataType":"enum","enums":["quantity"]},{"dataType":"enum","enums":["shop_rating"]}]},
                sort_order: {"in":"query","name":"sort_order","dataType":"union","subSchemas":[{"dataType":"enum","enums":["asc"]},{"dataType":"enum","enums":["desc"]}]},
                page: {"in":"query","name":"page","dataType":"double"},
                page_size: {"in":"query","name":"page_size","dataType":"double"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/game-items/:id/listings',
            ...(fetchMiddlewares<RequestHandler>(GameItemsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(GameItemsV2Controller.prototype.getListings)),

            async function GameItemsV2Controller_getListings(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsGameItemsV2Controller_getListings, request, response });

                const controller = new GameItemsV2Controller();

              await templateService.apiHandler({
                methodName: 'getListings',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsGameItemsV2Controller_searchGameItemAggregates: Record<string, TsoaRoute.ParameterSchema> = {
                text: {"in":"query","name":"text","dataType":"string"},
                item_type: {"in":"query","name":"item_type","dataType":"string"},
                price_min: {"in":"query","name":"price_min","dataType":"double"},
                price_max: {"in":"query","name":"price_max","dataType":"double"},
                quantity_min: {"in":"query","name":"quantity_min","dataType":"double"},
                quantity_max: {"in":"query","name":"quantity_max","dataType":"double"},
                sort_by: {"in":"query","name":"sort_by","dataType":"union","subSchemas":[{"dataType":"enum","enums":["price"]},{"dataType":"enum","enums":["quantity"]},{"dataType":"enum","enums":["name"]},{"dataType":"enum","enums":["shop_count"]}]},
                sort_order: {"in":"query","name":"sort_order","dataType":"union","subSchemas":[{"dataType":"enum","enums":["asc"]},{"dataType":"enum","enums":["desc"]}]},
                page: {"in":"query","name":"page","dataType":"double"},
                page_size: {"in":"query","name":"page_size","dataType":"double"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/game-items/aggregates',
            ...(fetchMiddlewares<RequestHandler>(GameItemsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(GameItemsV2Controller.prototype.searchGameItemAggregates)),

            async function GameItemsV2Controller_searchGameItemAggregates(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsGameItemsV2Controller_searchGameItemAggregates, request, response });

                const controller = new GameItemsV2Controller();

              await templateService.apiHandler({
                methodName: 'searchGameItemAggregates',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsWishlistsController_getWishlists: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/game-data/wishlists',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(WishlistsController)),
            ...(fetchMiddlewares<RequestHandler>(WishlistsController.prototype.getWishlists)),

            async function WishlistsController_getWishlists(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsWishlistsController_getWishlists, request, response });

                const controller = new WishlistsController();

              await templateService.apiHandler({
                methodName: 'getWishlists',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsWishlistsController_createWishlist: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"CreateWishlistRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/game-data/wishlists',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(WishlistsController)),
            ...(fetchMiddlewares<RequestHandler>(WishlistsController.prototype.createWishlist)),

            async function WishlistsController_createWishlist(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsWishlistsController_createWishlist, request, response });

                const controller = new WishlistsController();

              await templateService.apiHandler({
                methodName: 'createWishlist',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsWishlistsController_getWishlist: Record<string, TsoaRoute.ParameterSchema> = {
                wishlist_id: {"in":"path","name":"wishlist_id","required":true,"dataType":"string"},
                share_token: {"in":"query","name":"share_token","dataType":"string"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/game-data/wishlists/:wishlist_id',
            ...(fetchMiddlewares<RequestHandler>(WishlistsController)),
            ...(fetchMiddlewares<RequestHandler>(WishlistsController.prototype.getWishlist)),

            async function WishlistsController_getWishlist(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsWishlistsController_getWishlist, request, response });

                const controller = new WishlistsController();

              await templateService.apiHandler({
                methodName: 'getWishlist',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsWishlistsController_updateWishlist: Record<string, TsoaRoute.ParameterSchema> = {
                wishlist_id: {"in":"path","name":"wishlist_id","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"UpdateWishlistRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.put('/game-data/wishlists/:wishlist_id',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(WishlistsController)),
            ...(fetchMiddlewares<RequestHandler>(WishlistsController.prototype.updateWishlist)),

            async function WishlistsController_updateWishlist(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsWishlistsController_updateWishlist, request, response });

                const controller = new WishlistsController();

              await templateService.apiHandler({
                methodName: 'updateWishlist',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsWishlistsController_deleteWishlist: Record<string, TsoaRoute.ParameterSchema> = {
                wishlist_id: {"in":"path","name":"wishlist_id","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.delete('/game-data/wishlists/:wishlist_id',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(WishlistsController)),
            ...(fetchMiddlewares<RequestHandler>(WishlistsController.prototype.deleteWishlist)),

            async function WishlistsController_deleteWishlist(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsWishlistsController_deleteWishlist, request, response });

                const controller = new WishlistsController();

              await templateService.apiHandler({
                methodName: 'deleteWishlist',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsWishlistsController_addWishlistItem: Record<string, TsoaRoute.ParameterSchema> = {
                wishlist_id: {"in":"path","name":"wishlist_id","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"AddWishlistItemRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/game-data/wishlists/:wishlist_id/items',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(WishlistsController)),
            ...(fetchMiddlewares<RequestHandler>(WishlistsController.prototype.addWishlistItem)),

            async function WishlistsController_addWishlistItem(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsWishlistsController_addWishlistItem, request, response });

                const controller = new WishlistsController();

              await templateService.apiHandler({
                methodName: 'addWishlistItem',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsWishlistsController_removeWishlistItem: Record<string, TsoaRoute.ParameterSchema> = {
                wishlist_id: {"in":"path","name":"wishlist_id","required":true,"dataType":"string"},
                item_id: {"in":"path","name":"item_id","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.delete('/game-data/wishlists/:wishlist_id/items/:item_id',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(WishlistsController)),
            ...(fetchMiddlewares<RequestHandler>(WishlistsController.prototype.removeWishlistItem)),

            async function WishlistsController_removeWishlistItem(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsWishlistsController_removeWishlistItem, request, response });

                const controller = new WishlistsController();

              await templateService.apiHandler({
                methodName: 'removeWishlistItem',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsWishlistsController_updateWishlistItem: Record<string, TsoaRoute.ParameterSchema> = {
                wishlist_id: {"in":"path","name":"wishlist_id","required":true,"dataType":"string"},
                item_id: {"in":"path","name":"item_id","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"UpdateWishlistItemRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.put('/game-data/wishlists/:wishlist_id/items/:item_id',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(WishlistsController)),
            ...(fetchMiddlewares<RequestHandler>(WishlistsController.prototype.updateWishlistItem)),

            async function WishlistsController_updateWishlistItem(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsWishlistsController_updateWishlistItem, request, response });

                const controller = new WishlistsController();

              await templateService.apiHandler({
                methodName: 'updateWishlistItem',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsWishlistsController_generateShoppingList: Record<string, TsoaRoute.ParameterSchema> = {
                wishlist_id: {"in":"path","name":"wishlist_id","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/game-data/wishlists/:wishlist_id/shopping-list',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(WishlistsController)),
            ...(fetchMiddlewares<RequestHandler>(WishlistsController.prototype.generateShoppingList)),

            async function WishlistsController_generateShoppingList(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsWishlistsController_generateShoppingList, request, response });

                const controller = new WishlistsController();

              await templateService.apiHandler({
                methodName: 'generateShoppingList',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsWikiController_searchItems: Record<string, TsoaRoute.ParameterSchema> = {
                text: {"in":"query","name":"text","dataType":"string"},
                type: {"in":"query","name":"type","dataType":"string"},
                sub_type: {"in":"query","name":"sub_type","dataType":"string"},
                size: {"in":"query","name":"size","dataType":"string"},
                grade: {"in":"query","name":"grade","dataType":"string"},
                manufacturer: {"in":"query","name":"manufacturer","dataType":"string"},
                category: {"in":"query","name":"category","dataType":"string"},
                version_id: {"in":"query","name":"version_id","dataType":"string"},
                page: {"default":1,"in":"query","name":"page","dataType":"double"},
                page_size: {"default":20,"in":"query","name":"page_size","dataType":"double"},
        };
        app.get('/game-data/wiki/items',
            ...(fetchMiddlewares<RequestHandler>(WikiController)),
            ...(fetchMiddlewares<RequestHandler>(WikiController.prototype.searchItems)),

            async function WikiController_searchItems(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsWikiController_searchItems, request, response });

                const controller = new WikiController();

              await templateService.apiHandler({
                methodName: 'searchItems',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsWikiController_getItemDetail: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
        };
        app.get('/game-data/wiki/items/:id',
            ...(fetchMiddlewares<RequestHandler>(WikiController)),
            ...(fetchMiddlewares<RequestHandler>(WikiController.prototype.getItemDetail)),

            async function WikiController_getItemDetail(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsWikiController_getItemDetail, request, response });

                const controller = new WikiController();

              await templateService.apiHandler({
                methodName: 'getItemDetail',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsWikiController_getItemShops: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
        };
        app.get('/game-data/wiki/items/:id/shops',
            ...(fetchMiddlewares<RequestHandler>(WikiController)),
            ...(fetchMiddlewares<RequestHandler>(WikiController.prototype.getItemShops)),

            async function WikiController_getItemShops(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsWikiController_getItemShops, request, response });

                const controller = new WikiController();

              await templateService.apiHandler({
                methodName: 'getItemShops',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsWikiController_getCompareTable: Record<string, TsoaRoute.ParameterSchema> = {
                category: {"in":"path","name":"category","required":true,"ref":"WikiCompareCategory"},
        };
        app.get('/game-data/wiki/compare/:category',
            ...(fetchMiddlewares<RequestHandler>(WikiController)),
            ...(fetchMiddlewares<RequestHandler>(WikiController.prototype.getCompareTable)),

            async function WikiController_getCompareTable(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsWikiController_getCompareTable, request, response });

                const controller = new WikiController();

              await templateService.apiHandler({
                methodName: 'getCompareTable',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsWikiController_getShips: Record<string, TsoaRoute.ParameterSchema> = {
                manufacturer: {"in":"query","name":"manufacturer","dataType":"string"},
                focus: {"in":"query","name":"focus","dataType":"string"},
                size: {"in":"query","name":"size","dataType":"string"},
                page: {"default":1,"in":"query","name":"page","dataType":"double"},
                page_size: {"default":20,"in":"query","name":"page_size","dataType":"double"},
        };
        app.get('/game-data/wiki/ships',
            ...(fetchMiddlewares<RequestHandler>(WikiController)),
            ...(fetchMiddlewares<RequestHandler>(WikiController.prototype.getShips)),

            async function WikiController_getShips(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsWikiController_getShips, request, response });

                const controller = new WikiController();

              await templateService.apiHandler({
                methodName: 'getShips',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsWikiController_getShipDetail: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
        };
        app.get('/game-data/wiki/ships/:id',
            ...(fetchMiddlewares<RequestHandler>(WikiController)),
            ...(fetchMiddlewares<RequestHandler>(WikiController.prototype.getShipDetail)),

            async function WikiController_getShipDetail(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsWikiController_getShipDetail, request, response });

                const controller = new WikiController();

              await templateService.apiHandler({
                methodName: 'getShipDetail',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsWikiController_getCommodities: Record<string, TsoaRoute.ParameterSchema> = {
                category: {"in":"query","name":"category","dataType":"string"},
                can_be_mined: {"in":"query","name":"can_be_mined","dataType":"boolean"},
                page: {"default":1,"in":"query","name":"page","dataType":"double"},
                page_size: {"default":20,"in":"query","name":"page_size","dataType":"double"},
        };
        app.get('/game-data/wiki/commodities',
            ...(fetchMiddlewares<RequestHandler>(WikiController)),
            ...(fetchMiddlewares<RequestHandler>(WikiController.prototype.getCommodities)),

            async function WikiController_getCommodities(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsWikiController_getCommodities, request, response });

                const controller = new WikiController();

              await templateService.apiHandler({
                methodName: 'getCommodities',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsWikiController_getLocations: Record<string, TsoaRoute.ParameterSchema> = {
                parent_id: {"in":"query","name":"parent_id","dataType":"string"},
        };
        app.get('/game-data/wiki/locations',
            ...(fetchMiddlewares<RequestHandler>(WikiController)),
            ...(fetchMiddlewares<RequestHandler>(WikiController.prototype.getLocations)),

            async function WikiController_getLocations(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsWikiController_getLocations, request, response });

                const controller = new WikiController();

              await templateService.apiHandler({
                methodName: 'getLocations',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsWikiController_getManufacturers: Record<string, TsoaRoute.ParameterSchema> = {
        };
        app.get('/game-data/wiki/manufacturers',
            ...(fetchMiddlewares<RequestHandler>(WikiController)),
            ...(fetchMiddlewares<RequestHandler>(WikiController.prototype.getManufacturers)),

            async function WikiController_getManufacturers(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsWikiController_getManufacturers, request, response });

                const controller = new WikiController();

              await templateService.apiHandler({
                methodName: 'getManufacturers',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsWikiController_getManufacturerDetail: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
        };
        app.get('/game-data/wiki/manufacturers/:id',
            ...(fetchMiddlewares<RequestHandler>(WikiController)),
            ...(fetchMiddlewares<RequestHandler>(WikiController.prototype.getManufacturerDetail)),

            async function WikiController_getManufacturerDetail(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsWikiController_getManufacturerDetail, request, response });

                const controller = new WikiController();

              await templateService.apiHandler({
                methodName: 'getManufacturerDetail',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsVersionsController_listVersions: Record<string, TsoaRoute.ParameterSchema> = {
        };
        app.get('/game-data/versions',
            ...(fetchMiddlewares<RequestHandler>(VersionsController)),
            ...(fetchMiddlewares<RequestHandler>(VersionsController.prototype.listVersions)),

            async function VersionsController_listVersions(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsVersionsController_listVersions, request, response });

                const controller = new VersionsController();

              await templateService.apiHandler({
                methodName: 'listVersions',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsVersionsController_getActiveVersions: Record<string, TsoaRoute.ParameterSchema> = {
        };
        app.get('/game-data/versions/active',
            ...(fetchMiddlewares<RequestHandler>(VersionsController)),
            ...(fetchMiddlewares<RequestHandler>(VersionsController.prototype.getActiveVersions)),

            async function VersionsController_getActiveVersions(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsVersionsController_getActiveVersions, request, response });

                const controller = new VersionsController();

              await templateService.apiHandler({
                methodName: 'getActiveVersions',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsVersionsController_selectVersion: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"SelectVersionRequest"},
        };
        app.post('/game-data/versions/select',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(VersionsController)),
            ...(fetchMiddlewares<RequestHandler>(VersionsController.prototype.selectVersion)),

            async function VersionsController_selectVersion(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsVersionsController_selectVersion, request, response });

                const controller = new VersionsController();

              await templateService.apiHandler({
                methodName: 'selectVersion',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsResourcesController_searchResources: Record<string, TsoaRoute.ParameterSchema> = {
                text: {"in":"query","name":"text","dataType":"string"},
                resource_category: {"in":"query","name":"resource_category","dataType":"string"},
                resource_subcategory: {"in":"query","name":"resource_subcategory","dataType":"string"},
                acquisition_method: {"in":"query","name":"acquisition_method","dataType":"union","subSchemas":[{"dataType":"enum","enums":["mined"]},{"dataType":"enum","enums":["purchased"]},{"dataType":"enum","enums":["salvaged"]},{"dataType":"enum","enums":["looted"]}]},
                version_id: {"in":"query","name":"version_id","dataType":"string"},
                page: {"default":1,"in":"query","name":"page","dataType":"double"},
                page_size: {"default":20,"in":"query","name":"page_size","dataType":"double"},
        };
        app.get('/game-data/resources/search',
            ...(fetchMiddlewares<RequestHandler>(ResourcesController)),
            ...(fetchMiddlewares<RequestHandler>(ResourcesController.prototype.searchResources)),

            async function ResourcesController_searchResources(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsResourcesController_searchResources, request, response });

                const controller = new ResourcesController();

              await templateService.apiHandler({
                methodName: 'searchResources',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsResourcesController_getResourceCategories: Record<string, TsoaRoute.ParameterSchema> = {
                version_id: {"in":"query","name":"version_id","dataType":"string"},
        };
        app.get('/game-data/resources/categories',
            ...(fetchMiddlewares<RequestHandler>(ResourcesController)),
            ...(fetchMiddlewares<RequestHandler>(ResourcesController.prototype.getResourceCategories)),

            async function ResourcesController_getResourceCategories(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsResourcesController_getResourceCategories, request, response });

                const controller = new ResourcesController();

              await templateService.apiHandler({
                methodName: 'getResourceCategories',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsResourcesController_getResource: Record<string, TsoaRoute.ParameterSchema> = {
                resource_id: {"in":"path","name":"resource_id","required":true,"dataType":"string"},
        };
        app.get('/game-data/resources/:resource_id',
            ...(fetchMiddlewares<RequestHandler>(ResourcesController)),
            ...(fetchMiddlewares<RequestHandler>(ResourcesController.prototype.getResource)),

            async function ResourcesController_getResource(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsResourcesController_getResource, request, response });

                const controller = new ResourcesController();

              await templateService.apiHandler({
                methodName: 'getResource',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsMissionsController_searchMissions: Record<string, TsoaRoute.ParameterSchema> = {
                text: {"in":"query","name":"text","dataType":"string"},
                category: {"in":"query","name":"category","dataType":"string"},
                career_type: {"in":"query","name":"career_type","dataType":"string"},
                star_system: {"in":"query","name":"star_system","dataType":"string"},
                planet_moon: {"in":"query","name":"planet_moon","dataType":"string"},
                faction: {"in":"query","name":"faction","dataType":"string"},
                mission_giver_org: {"in":"query","name":"mission_giver_org","dataType":"string"},
                legal_status: {"in":"query","name":"legal_status","dataType":"union","subSchemas":[{"dataType":"enum","enums":["LEGAL"]},{"dataType":"enum","enums":["ILLEGAL"]}]},
                difficulty_min: {"in":"query","name":"difficulty_min","dataType":"double"},
                difficulty_max: {"in":"query","name":"difficulty_max","dataType":"double"},
                is_shareable: {"in":"query","name":"is_shareable","dataType":"boolean"},
                availability_type: {"in":"query","name":"availability_type","dataType":"string"},
                associated_event: {"in":"query","name":"associated_event","dataType":"string"},
                is_chain_starter: {"in":"query","name":"is_chain_starter","dataType":"boolean"},
                has_blueprint_rewards: {"in":"query","name":"has_blueprint_rewards","dataType":"boolean"},
                credit_reward_min: {"in":"query","name":"credit_reward_min","dataType":"double"},
                community_difficulty_min: {"in":"query","name":"community_difficulty_min","dataType":"double"},
                community_satisfaction_min: {"in":"query","name":"community_satisfaction_min","dataType":"double"},
                event_code: {"in":"query","name":"event_code","dataType":"string"},
                exclude_events: {"in":"query","name":"exclude_events","dataType":"boolean"},
                version_id: {"in":"query","name":"version_id","dataType":"string"},
                page: {"default":1,"in":"query","name":"page","dataType":"double"},
                page_size: {"default":20,"in":"query","name":"page_size","dataType":"double"},
        };
        app.get('/game-data/missions/search',
            ...(fetchMiddlewares<RequestHandler>(MissionsController)),
            ...(fetchMiddlewares<RequestHandler>(MissionsController.prototype.searchMissions)),

            async function MissionsController_searchMissions(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsMissionsController_searchMissions, request, response });

                const controller = new MissionsController();

              await templateService.apiHandler({
                methodName: 'searchMissions',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsMissionsController_getMissionChains: Record<string, TsoaRoute.ParameterSchema> = {
                version_id: {"in":"query","name":"version_id","dataType":"string"},
        };
        app.get('/game-data/missions/chains',
            ...(fetchMiddlewares<RequestHandler>(MissionsController)),
            ...(fetchMiddlewares<RequestHandler>(MissionsController.prototype.getMissionChains)),

            async function MissionsController_getMissionChains(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsMissionsController_getMissionChains, request, response });

                const controller = new MissionsController();

              await templateService.apiHandler({
                methodName: 'getMissionChains',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsMissionsController_getReputationRanks: Record<string, TsoaRoute.ParameterSchema> = {
                scope_code: {"in":"query","name":"scope_code","dataType":"string"},
        };
        app.get('/game-data/missions/reputation-ranks',
            ...(fetchMiddlewares<RequestHandler>(MissionsController)),
            ...(fetchMiddlewares<RequestHandler>(MissionsController.prototype.getReputationRanks)),

            async function MissionsController_getReputationRanks(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsMissionsController_getReputationRanks, request, response });

                const controller = new MissionsController();

              await templateService.apiHandler({
                methodName: 'getReputationRanks',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsMissionsController_getGameEvents: Record<string, TsoaRoute.ParameterSchema> = {
        };
        app.get('/game-data/missions/events',
            ...(fetchMiddlewares<RequestHandler>(MissionsController)),
            ...(fetchMiddlewares<RequestHandler>(MissionsController.prototype.getGameEvents)),

            async function MissionsController_getGameEvents(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsMissionsController_getGameEvents, request, response });

                const controller = new MissionsController();

              await templateService.apiHandler({
                methodName: 'getGameEvents',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsMissionsController_getMissionHubs: Record<string, TsoaRoute.ParameterSchema> = {
        };
        app.get('/game-data/missions/hubs',
            ...(fetchMiddlewares<RequestHandler>(MissionsController)),
            ...(fetchMiddlewares<RequestHandler>(MissionsController.prototype.getMissionHubs)),

            async function MissionsController_getMissionHubs(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsMissionsController_getMissionHubs, request, response });

                const controller = new MissionsController();

              await templateService.apiHandler({
                methodName: 'getMissionHubs',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsMissionsController_getMissionHub: Record<string, TsoaRoute.ParameterSchema> = {
                kind: {"in":"path","name":"kind","required":true,"ref":"MissionHubKind"},
                slug: {"in":"path","name":"slug","required":true,"dataType":"string"},
                page: {"default":1,"in":"query","name":"page","dataType":"double"},
                page_size: {"default":100,"in":"query","name":"page_size","dataType":"double"},
                sort: {"in":"query","name":"sort","ref":"MissionHubSort"},
                type: {"in":"query","name":"type","dataType":"string"},
                max_rank: {"in":"query","name":"max_rank","dataType":"double"},
                has_blueprints: {"in":"query","name":"has_blueprints","dataType":"boolean"},
        };
        app.get('/game-data/missions/hubs/:kind/:slug',
            ...(fetchMiddlewares<RequestHandler>(MissionsController)),
            ...(fetchMiddlewares<RequestHandler>(MissionsController.prototype.getMissionHub)),

            async function MissionsController_getMissionHub(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsMissionsController_getMissionHub, request, response });

                const controller = new MissionsController();

              await templateService.apiHandler({
                methodName: 'getMissionHub',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsMissionsController_getMissionDetail: Record<string, TsoaRoute.ParameterSchema> = {
                mission_id: {"in":"path","name":"mission_id","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/game-data/missions/:mission_id',
            ...(fetchMiddlewares<RequestHandler>(MissionsController)),
            ...(fetchMiddlewares<RequestHandler>(MissionsController.prototype.getMissionDetail)),

            async function MissionsController_getMissionDetail(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsMissionsController_getMissionDetail, request, response });

                const controller = new MissionsController();

              await templateService.apiHandler({
                methodName: 'getMissionDetail',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsMissionsController_getMissionDetailByCode: Record<string, TsoaRoute.ParameterSchema> = {
                mission_code: {"in":"path","name":"mission_code","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/game-data/missions/by-code/:mission_code',
            ...(fetchMiddlewares<RequestHandler>(MissionsController)),
            ...(fetchMiddlewares<RequestHandler>(MissionsController.prototype.getMissionDetailByCode)),

            async function MissionsController_getMissionDetailByCode(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsMissionsController_getMissionDetailByCode, request, response });

                const controller = new MissionsController();

              await templateService.apiHandler({
                methodName: 'getMissionDetailByCode',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsMissionsController_getMissionBlueprints: Record<string, TsoaRoute.ParameterSchema> = {
                mission_id: {"in":"path","name":"mission_id","required":true,"dataType":"string"},
        };
        app.get('/game-data/missions/:mission_id/blueprints',
            ...(fetchMiddlewares<RequestHandler>(MissionsController)),
            ...(fetchMiddlewares<RequestHandler>(MissionsController.prototype.getMissionBlueprints)),

            async function MissionsController_getMissionBlueprints(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsMissionsController_getMissionBlueprints, request, response });

                const controller = new MissionsController();

              await templateService.apiHandler({
                methodName: 'getMissionBlueprints',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsMissionsController_completeMission: Record<string, TsoaRoute.ParameterSchema> = {
                mission_id: {"in":"path","name":"mission_id","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"dataType":"nestedObjectLiteral","nestedProperties":{"completion_notes":{"dataType":"string"},"blueprints_rewarded":{"dataType":"array","array":{"dataType":"string"}}}},
        };
        app.post('/game-data/missions/:mission_id/complete',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(MissionsController)),
            ...(fetchMiddlewares<RequestHandler>(MissionsController.prototype.completeMission)),

            async function MissionsController_completeMission(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsMissionsController_completeMission, request, response });

                const controller = new MissionsController();

              await templateService.apiHandler({
                methodName: 'completeMission',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsMissionsController_rateMission: Record<string, TsoaRoute.ParameterSchema> = {
                mission_id: {"in":"path","name":"mission_id","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"dataType":"nestedObjectLiteral","nestedProperties":{"rating_comment":{"dataType":"string"},"satisfaction_rating":{"dataType":"double","required":true},"difficulty_rating":{"dataType":"double","required":true}}},
        };
        app.post('/game-data/missions/:mission_id/rate',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(MissionsController)),
            ...(fetchMiddlewares<RequestHandler>(MissionsController.prototype.rateMission)),

            async function MissionsController_rateMission(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsMissionsController_rateMission, request, response });

                const controller = new MissionsController();

              await templateService.apiHandler({
                methodName: 'rateMission',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsMiningController_searchOres: Record<string, TsoaRoute.ParameterSchema> = {
                text: {"in":"query","name":"text","dataType":"string"},
                system: {"in":"query","name":"system","dataType":"string"},
                mining_method: {"in":"query","name":"mining_method","dataType":"union","subSchemas":[{"dataType":"enum","enums":["ship"]},{"dataType":"enum","enums":["ground"]},{"dataType":"enum","enums":["fps"]}]},
                rarity: {"in":"query","name":"rarity","dataType":"union","subSchemas":[{"dataType":"enum","enums":["common"]},{"dataType":"enum","enums":["uncommon"]},{"dataType":"enum","enums":["rare"]},{"dataType":"enum","enums":["epic"]},{"dataType":"enum","enums":["legendary"]}]},
                page: {"default":1,"in":"query","name":"page","dataType":"double"},
                page_size: {"default":20,"in":"query","name":"page_size","dataType":"double"},
        };
        app.get('/game-data/mining/ores',
            ...(fetchMiddlewares<RequestHandler>(MiningController)),
            ...(fetchMiddlewares<RequestHandler>(MiningController.prototype.searchOres)),

            async function MiningController_searchOres(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsMiningController_searchOres, request, response });

                const controller = new MiningController();

              await templateService.apiHandler({
                methodName: 'searchOres',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsMiningController_getOreDetail: Record<string, TsoaRoute.ParameterSchema> = {
                name: {"in":"path","name":"name","required":true,"dataType":"string"},
        };
        app.get('/game-data/mining/ores/:name',
            ...(fetchMiddlewares<RequestHandler>(MiningController)),
            ...(fetchMiddlewares<RequestHandler>(MiningController.prototype.getOreDetail)),

            async function MiningController_getOreDetail(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsMiningController_getOreDetail, request, response });

                const controller = new MiningController();

              await templateService.apiHandler({
                methodName: 'getOreDetail',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsMiningController_searchLocations: Record<string, TsoaRoute.ParameterSchema> = {
                text: {"in":"query","name":"text","dataType":"string"},
                system: {"in":"query","name":"system","dataType":"string"},
                location_type: {"in":"query","name":"location_type","dataType":"union","subSchemas":[{"dataType":"enum","enums":["surface"]},{"dataType":"enum","enums":["asteroidfield"]}]},
                mining_method: {"in":"query","name":"mining_method","dataType":"union","subSchemas":[{"dataType":"enum","enums":["ship"]},{"dataType":"enum","enums":["ground"]},{"dataType":"enum","enums":["fps"]}]},
                page: {"default":1,"in":"query","name":"page","dataType":"double"},
                page_size: {"default":20,"in":"query","name":"page_size","dataType":"double"},
        };
        app.get('/game-data/mining/locations',
            ...(fetchMiddlewares<RequestHandler>(MiningController)),
            ...(fetchMiddlewares<RequestHandler>(MiningController.prototype.searchLocations)),

            async function MiningController_searchLocations(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsMiningController_searchLocations, request, response });

                const controller = new MiningController();

              await templateService.apiHandler({
                methodName: 'searchLocations',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsMiningController_getLocationDetail: Record<string, TsoaRoute.ParameterSchema> = {
                name: {"in":"path","name":"name","required":true,"dataType":"string"},
        };
        app.get('/game-data/mining/locations/:name',
            ...(fetchMiddlewares<RequestHandler>(MiningController)),
            ...(fetchMiddlewares<RequestHandler>(MiningController.prototype.getLocationDetail)),

            async function MiningController_getLocationDetail(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsMiningController_getLocationDetail, request, response });

                const controller = new MiningController();

              await templateService.apiHandler({
                methodName: 'getLocationDetail',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsMiningController_getRefiningMethods: Record<string, TsoaRoute.ParameterSchema> = {
        };
        app.get('/game-data/mining/refining-methods',
            ...(fetchMiddlewares<RequestHandler>(MiningController)),
            ...(fetchMiddlewares<RequestHandler>(MiningController.prototype.getRefiningMethods)),

            async function MiningController_getRefiningMethods(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsMiningController_getRefiningMethods, request, response });

                const controller = new MiningController();

              await templateService.apiHandler({
                methodName: 'getRefiningMethods',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsCraftingController_calculateQuality: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"CalculateQualityRequest"},
        };
        app.post('/game-data/crafting/calculate-quality',
            ...(fetchMiddlewares<RequestHandler>(CraftingController)),
            ...(fetchMiddlewares<RequestHandler>(CraftingController.prototype.calculateQuality)),

            async function CraftingController_calculateQuality(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsCraftingController_calculateQuality, request, response });

                const controller = new CraftingController();

              await templateService.apiHandler({
                methodName: 'calculateQuality',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsCraftingController_simulateCrafting: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"SimulateCraftingRequest"},
        };
        app.post('/game-data/crafting/simulate',
            ...(fetchMiddlewares<RequestHandler>(CraftingController)),
            ...(fetchMiddlewares<RequestHandler>(CraftingController.prototype.simulateCrafting)),

            async function CraftingController_simulateCrafting(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsCraftingController_simulateCrafting, request, response });

                const controller = new CraftingController();

              await templateService.apiHandler({
                methodName: 'simulateCrafting',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsCraftingController_recordCrafting: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"RecordCraftingRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/game-data/crafting/craft',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(CraftingController)),
            ...(fetchMiddlewares<RequestHandler>(CraftingController.prototype.recordCrafting)),

            async function CraftingController_recordCrafting(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsCraftingController_recordCrafting, request, response });

                const controller = new CraftingController();

              await templateService.apiHandler({
                methodName: 'recordCrafting',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsCraftingController_getCraftingHistory: Record<string, TsoaRoute.ParameterSchema> = {
                blueprint_id: {"in":"query","name":"blueprint_id","dataType":"string"},
                page: {"default":1,"in":"query","name":"page","dataType":"double"},
                page_size: {"default":20,"in":"query","name":"page_size","dataType":"double"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/game-data/crafting/history',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(CraftingController)),
            ...(fetchMiddlewares<RequestHandler>(CraftingController.prototype.getCraftingHistory)),

            async function CraftingController_getCraftingHistory(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsCraftingController_getCraftingHistory, request, response });

                const controller = new CraftingController();

              await templateService.apiHandler({
                methodName: 'getCraftingHistory',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsCraftingController_getCraftableItems: Record<string, TsoaRoute.ParameterSchema> = {
                item_category: {"in":"query","name":"item_category","dataType":"string"},
                rarity: {"in":"query","name":"rarity","dataType":"string"},
                tier: {"in":"query","name":"tier","dataType":"double"},
                craftable_only: {"in":"query","name":"craftable_only","dataType":"boolean"},
                version_id: {"in":"query","name":"version_id","dataType":"string"},
                page: {"default":1,"in":"query","name":"page","dataType":"double"},
                page_size: {"default":20,"in":"query","name":"page_size","dataType":"double"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/game-data/crafting/craftable-items',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(CraftingController)),
            ...(fetchMiddlewares<RequestHandler>(CraftingController.prototype.getCraftableItems)),

            async function CraftingController_getCraftableItems(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsCraftingController_getCraftableItems, request, response });

                const controller = new CraftingController();

              await templateService.apiHandler({
                methodName: 'getCraftableItems',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsCraftingController_getCraftingStatistics: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/game-data/crafting/statistics',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(CraftingController)),
            ...(fetchMiddlewares<RequestHandler>(CraftingController.prototype.getCraftingStatistics)),

            async function CraftingController_getCraftingStatistics(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsCraftingController_getCraftingStatistics, request, response });

                const controller = new CraftingController();

              await templateService.apiHandler({
                methodName: 'getCraftingStatistics',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsBlueprintsController_searchBlueprints: Record<string, TsoaRoute.ParameterSchema> = {
                text: {"in":"query","name":"text","dataType":"string"},
                item_category: {"in":"query","name":"item_category","dataType":"string"},
                item_subcategory: {"in":"query","name":"item_subcategory","dataType":"string"},
                rarity: {"in":"query","name":"rarity","dataType":"string"},
                tier: {"in":"query","name":"tier","dataType":"double"},
                crafting_station_type: {"in":"query","name":"crafting_station_type","dataType":"string"},
                output_game_item_id: {"in":"query","name":"output_game_item_id","dataType":"string"},
                user_owned_only: {"in":"query","name":"user_owned_only","dataType":"boolean"},
                source: {"in":"query","name":"source","dataType":"string"},
                manufacturer: {"in":"query","name":"manufacturer","dataType":"string"},
                ingredient_name: {"in":"query","name":"ingredient_name","dataType":"string"},
                sourceable: {"in":"query","name":"sourceable","dataType":"boolean"},
                has_mission_source: {"in":"query","name":"has_mission_source","dataType":"boolean"},
                version_id: {"in":"query","name":"version_id","dataType":"string"},
                page: {"default":1,"in":"query","name":"page","dataType":"double"},
                page_size: {"default":20,"in":"query","name":"page_size","dataType":"double"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/game-data/blueprints/search',
            ...(fetchMiddlewares<RequestHandler>(BlueprintsController)),
            ...(fetchMiddlewares<RequestHandler>(BlueprintsController.prototype.searchBlueprints)),

            async function BlueprintsController_searchBlueprints(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsBlueprintsController_searchBlueprints, request, response });

                const controller = new BlueprintsController();

              await templateService.apiHandler({
                methodName: 'searchBlueprints',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsBlueprintsController_getBlueprintCategories: Record<string, TsoaRoute.ParameterSchema> = {
                version_id: {"in":"query","name":"version_id","dataType":"string"},
        };
        app.get('/game-data/blueprints/categories',
            ...(fetchMiddlewares<RequestHandler>(BlueprintsController)),
            ...(fetchMiddlewares<RequestHandler>(BlueprintsController.prototype.getBlueprintCategories)),

            async function BlueprintsController_getBlueprintCategories(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsBlueprintsController_getBlueprintCategories, request, response });

                const controller = new BlueprintsController();

              await templateService.apiHandler({
                methodName: 'getBlueprintCategories',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsBlueprintsController_getUserBlueprintInventory: Record<string, TsoaRoute.ParameterSchema> = {
                item_category: {"in":"query","name":"item_category","dataType":"string"},
                rarity: {"in":"query","name":"rarity","dataType":"string"},
                version_id: {"in":"query","name":"version_id","dataType":"string"},
                sort_by: {"default":"acquisition_date","in":"query","name":"sort_by","dataType":"union","subSchemas":[{"dataType":"enum","enums":["acquisition_date"]},{"dataType":"enum","enums":["blueprint_name"]}]},
                sort_order: {"default":"desc","in":"query","name":"sort_order","dataType":"union","subSchemas":[{"dataType":"enum","enums":["asc"]},{"dataType":"enum","enums":["desc"]}]},
                page: {"default":1,"in":"query","name":"page","dataType":"double"},
                page_size: {"default":50,"in":"query","name":"page_size","dataType":"double"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/game-data/blueprints/inventory',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(BlueprintsController)),
            ...(fetchMiddlewares<RequestHandler>(BlueprintsController.prototype.getUserBlueprintInventory)),

            async function BlueprintsController_getUserBlueprintInventory(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsBlueprintsController_getUserBlueprintInventory, request, response });

                const controller = new BlueprintsController();

              await templateService.apiHandler({
                methodName: 'getUserBlueprintInventory',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsBlueprintsController_getBlueprintDetail: Record<string, TsoaRoute.ParameterSchema> = {
                blueprint_id: {"in":"path","name":"blueprint_id","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/game-data/blueprints/:blueprint_id',
            ...(fetchMiddlewares<RequestHandler>(BlueprintsController)),
            ...(fetchMiddlewares<RequestHandler>(BlueprintsController.prototype.getBlueprintDetail)),

            async function BlueprintsController_getBlueprintDetail(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsBlueprintsController_getBlueprintDetail, request, response });

                const controller = new BlueprintsController();

              await templateService.apiHandler({
                methodName: 'getBlueprintDetail',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsBlueprintsController_getBlueprintDetailByCode: Record<string, TsoaRoute.ParameterSchema> = {
                blueprint_code: {"in":"path","name":"blueprint_code","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/game-data/blueprints/by-code/:blueprint_code',
            ...(fetchMiddlewares<RequestHandler>(BlueprintsController)),
            ...(fetchMiddlewares<RequestHandler>(BlueprintsController.prototype.getBlueprintDetailByCode)),

            async function BlueprintsController_getBlueprintDetailByCode(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsBlueprintsController_getBlueprintDetailByCode, request, response });

                const controller = new BlueprintsController();

              await templateService.apiHandler({
                methodName: 'getBlueprintDetailByCode',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsBlueprintsController_getBlueprintMissions: Record<string, TsoaRoute.ParameterSchema> = {
                blueprint_id: {"in":"path","name":"blueprint_id","required":true,"dataType":"string"},
                version_id: {"in":"query","name":"version_id","dataType":"string"},
        };
        app.get('/game-data/blueprints/:blueprint_id/missions',
            ...(fetchMiddlewares<RequestHandler>(BlueprintsController)),
            ...(fetchMiddlewares<RequestHandler>(BlueprintsController.prototype.getBlueprintMissions)),

            async function BlueprintsController_getBlueprintMissions(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsBlueprintsController_getBlueprintMissions, request, response });

                const controller = new BlueprintsController();

              await templateService.apiHandler({
                methodName: 'getBlueprintMissions',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsBlueprintsController_addBlueprintToInventory: Record<string, TsoaRoute.ParameterSchema> = {
                blueprint_id: {"in":"path","name":"blueprint_id","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"dataType":"nestedObjectLiteral","nestedProperties":{"acquisition_notes":{"dataType":"string"},"acquisition_location":{"dataType":"string"},"acquisition_method":{"dataType":"string"}}},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/game-data/blueprints/:blueprint_id/inventory',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(BlueprintsController)),
            ...(fetchMiddlewares<RequestHandler>(BlueprintsController.prototype.addBlueprintToInventory)),

            async function BlueprintsController_addBlueprintToInventory(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsBlueprintsController_addBlueprintToInventory, request, response });

                const controller = new BlueprintsController();

              await templateService.apiHandler({
                methodName: 'addBlueprintToInventory',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsBlueprintsController_removeBlueprintFromInventory: Record<string, TsoaRoute.ParameterSchema> = {
                blueprint_id: {"in":"path","name":"blueprint_id","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.delete('/game-data/blueprints/:blueprint_id/inventory',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(BlueprintsController)),
            ...(fetchMiddlewares<RequestHandler>(BlueprintsController.prototype.removeBlueprintFromInventory)),

            async function BlueprintsController_removeBlueprintFromInventory(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsBlueprintsController_removeBlueprintFromInventory, request, response });

                const controller = new BlueprintsController();

              await templateService.apiHandler({
                methodName: 'removeBlueprintFromInventory',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsBlueprintsController_getOrgBlueprintOwners: Record<string, TsoaRoute.ParameterSchema> = {
                blueprint_id: {"in":"path","name":"blueprint_id","required":true,"dataType":"string"},
                spectrum_id: {"in":"path","name":"spectrum_id","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/game-data/blueprints/:blueprint_id/org-owners/:spectrum_id',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(BlueprintsController)),
            ...(fetchMiddlewares<RequestHandler>(BlueprintsController.prototype.getOrgBlueprintOwners)),

            async function BlueprintsController_getOrgBlueprintOwners(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsBlueprintsController_getOrgBlueprintOwners, request, response });

                const controller = new BlueprintsController();

              await templateService.apiHandler({
                methodName: 'getOrgBlueprintOwners',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsBlueprintsController_findCraftableBlueprints: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"dataType":"nestedObjectLiteral","nestedProperties":{"owned_only":{"dataType":"boolean"},"materials":{"dataType":"array","array":{"dataType":"nestedObjectLiteral","nestedProperties":{"quality_value":{"dataType":"double"},"quantity_scu":{"dataType":"double","required":true},"game_item_id":{"dataType":"string","required":true}}},"required":true}}},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.post('/game-data/blueprints/craftable',
            ...(fetchMiddlewares<RequestHandler>(BlueprintsController)),
            ...(fetchMiddlewares<RequestHandler>(BlueprintsController.prototype.findCraftableBlueprints)),

            async function BlueprintsController_findCraftableBlueprints(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsBlueprintsController_findCraftableBlueprints, request, response });

                const controller = new BlueprintsController();

              await templateService.apiHandler({
                methodName: 'findCraftableBlueprints',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsEmailDeliverabilityController_getEmailDeliverability: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/email/deliverability',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(EmailDeliverabilityController)),
            ...(fetchMiddlewares<RequestHandler>(EmailDeliverabilityController.prototype.getEmailDeliverability)),

            async function EmailDeliverabilityController_getEmailDeliverability(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsEmailDeliverabilityController_getEmailDeliverability, request, response });

                const controller = new EmailDeliverabilityController();

              await templateService.apiHandler({
                methodName: 'getEmailDeliverability',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsEmailDeliverabilityController_reverifyEmail: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/email/deliverability/reverify',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(EmailDeliverabilityController)),
            ...(fetchMiddlewares<RequestHandler>(EmailDeliverabilityController.prototype.reverifyEmail)),

            async function EmailDeliverabilityController_reverifyEmail(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsEmailDeliverabilityController_reverifyEmail, request, response });

                const controller = new EmailDeliverabilityController();

              await templateService.apiHandler({
                methodName: 'reverifyEmail',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsDiscordLinkedServersV2Controller_getLinkedDiscordServers: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                shop: {"in":"query","name":"shop","dataType":"string"},
                org: {"in":"query","name":"org","dataType":"string"},
        };
        app.get('/discord/linked-servers',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(DiscordLinkedServersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(DiscordLinkedServersV2Controller.prototype.getLinkedDiscordServers)),

            async function DiscordLinkedServersV2Controller_getLinkedDiscordServers(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsDiscordLinkedServersV2Controller_getLinkedDiscordServers, request, response });

                const controller = new DiscordLinkedServersV2Controller();

              await templateService.apiHandler({
                methodName: 'getLinkedDiscordServers',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsDiscordLinkedServersV2Controller_updateLinkedDiscordServer: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                guildId: {"in":"path","name":"guildId","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"UpdateLinkedDiscordServerRequest"},
        };
        app.put('/discord/linked-servers/:guildId',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(DiscordLinkedServersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(DiscordLinkedServersV2Controller.prototype.updateLinkedDiscordServer)),

            async function DiscordLinkedServersV2Controller_updateLinkedDiscordServer(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsDiscordLinkedServersV2Controller_updateLinkedDiscordServer, request, response });

                const controller = new DiscordLinkedServersV2Controller();

              await templateService.apiHandler({
                methodName: 'updateLinkedDiscordServer',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsDiscordLinkedServersV2Controller_unlinkDiscordServer: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                guildId: {"in":"path","name":"guildId","required":true,"dataType":"string"},
                shop: {"in":"query","name":"shop","dataType":"string"},
                org: {"in":"query","name":"org","dataType":"string"},
        };
        app.delete('/discord/linked-servers/:guildId',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(DiscordLinkedServersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(DiscordLinkedServersV2Controller.prototype.unlinkDiscordServer)),

            async function DiscordLinkedServersV2Controller_unlinkDiscordServer(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsDiscordLinkedServersV2Controller_unlinkDiscordServer, request, response });

                const controller = new DiscordLinkedServersV2Controller();

              await templateService.apiHandler({
                methodName: 'unlinkDiscordServer',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 204,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsDiscordInstallV2Controller_recordDiscordInstallClick: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"DiscordInstallClickRequest"},
        };
        app.post('/discord/install-clicks',
            ...(fetchMiddlewares<RequestHandler>(DiscordInstallV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(DiscordInstallV2Controller.prototype.recordDiscordInstallClick)),

            async function DiscordInstallV2Controller_recordDiscordInstallClick(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsDiscordInstallV2Controller_recordDiscordInstallClick, request, response });

                const controller = new DiscordInstallV2Controller();

              await templateService.apiHandler({
                methodName: 'recordDiscordInstallClick',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 204,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsDebugV2Controller_getFeatureFlag: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/debug/feature-flag',
            ...(fetchMiddlewares<RequestHandler>(DebugV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(DebugV2Controller.prototype.getFeatureFlag)),

            async function DebugV2Controller_getFeatureFlag(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsDebugV2Controller_getFeatureFlag, request, response });

                const controller = new DebugV2Controller();

              await templateService.apiHandler({
                methodName: 'getFeatureFlag',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsDebugV2Controller_setFeatureFlag: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"body","name":"request","required":true,"ref":"SetFeatureFlagRequest"},
                expressRequest: {"in":"request","name":"expressRequest","required":true,"dataType":"object"},
        };
        app.post('/debug/feature-flag',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(DebugV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(DebugV2Controller.prototype.setFeatureFlag)),

            async function DebugV2Controller_setFeatureFlag(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsDebugV2Controller_setFeatureFlag, request, response });

                const controller = new DebugV2Controller();

              await templateService.apiHandler({
                methodName: 'setFeatureFlag',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsDashboardV2Controller_getLayout: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                owner_type: {"in":"query","name":"owner_type","ref":"DashboardOwnerType"},
                owner_id: {"in":"query","name":"owner_id","dataType":"string"},
        };
        app.get('/dashboard/layout',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(DashboardV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(DashboardV2Controller.prototype.getLayout)),

            async function DashboardV2Controller_getLayout(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsDashboardV2Controller_getLayout, request, response });

                const controller = new DashboardV2Controller();

              await templateService.apiHandler({
                methodName: 'getLayout',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsDashboardV2Controller_saveLayout: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"UpdateDashboardLayoutRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.put('/dashboard/layout',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(DashboardV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(DashboardV2Controller.prototype.saveLayout)),

            async function DashboardV2Controller_saveLayout(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsDashboardV2Controller_saveLayout, request, response });

                const controller = new DashboardV2Controller();

              await templateService.apiHandler({
                methodName: 'saveLayout',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsStorefrontEnquiriesV2Controller_createStorefrontEnquiry: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"CreateStorefrontEnquiryRequest"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.post('/storefront-enquiries',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(StorefrontEnquiriesV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(StorefrontEnquiriesV2Controller.prototype.createStorefrontEnquiry)),

            async function StorefrontEnquiriesV2Controller_createStorefrontEnquiry(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsStorefrontEnquiriesV2Controller_createStorefrontEnquiry, request, response });

                const controller = new StorefrontEnquiriesV2Controller();

              await templateService.apiHandler({
                methodName: 'createStorefrontEnquiry',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsStorefrontEnquiriesV2Controller_getStorefrontEnquiry: Record<string, TsoaRoute.ParameterSchema> = {
                target_type: {"in":"query","name":"target_type","required":true,"ref":"EnquiryTargetType"},
                target_id: {"in":"query","name":"target_id","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/storefront-enquiries',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(StorefrontEnquiriesV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(StorefrontEnquiriesV2Controller.prototype.getStorefrontEnquiry)),

            async function StorefrontEnquiriesV2Controller_getStorefrontEnquiry(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsStorefrontEnquiriesV2Controller_getStorefrontEnquiry, request, response });

                const controller = new StorefrontEnquiriesV2Controller();

              await templateService.apiHandler({
                methodName: 'getStorefrontEnquiry',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsContractorLinksV2Controller_getContractorSisterLinks: Record<string, TsoaRoute.ParameterSchema> = {
                spectrum_id: {"in":"path","name":"spectrum_id","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/contractors/:spectrum_id/links',
            ...(fetchMiddlewares<RequestHandler>(ContractorLinksV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ContractorLinksV2Controller.prototype.getContractorSisterLinks)),

            async function ContractorLinksV2Controller_getContractorSisterLinks(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsContractorLinksV2Controller_getContractorSisterLinks, request, response });

                const controller = new ContractorLinksV2Controller();

              await templateService.apiHandler({
                methodName: 'getContractorSisterLinks',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsContractAlertsV2Controller_getContractAlerts: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/contract-alerts',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ContractAlertsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ContractAlertsV2Controller.prototype.getContractAlerts)),

            async function ContractAlertsV2Controller_getContractAlerts(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsContractAlertsV2Controller_getContractAlerts, request, response });

                const controller = new ContractAlertsV2Controller();

              await templateService.apiHandler({
                methodName: 'getContractAlerts',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsContractAlertsV2Controller_updateContractAlert: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"UpdateContractAlertRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.put('/contract-alerts',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ContractAlertsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(ContractAlertsV2Controller.prototype.updateContractAlert)),

            async function ContractAlertsV2Controller_updateContractAlert(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsContractAlertsV2Controller_updateContractAlert, request, response });

                const controller = new ContractAlertsV2Controller();

              await templateService.apiHandler({
                methodName: 'updateContractAlert',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsCartV2Controller_getCart: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/cart',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(CartV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(CartV2Controller.prototype.getCart)),

            async function CartV2Controller_getCart(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsCartV2Controller_getCart, request, response });

                const controller = new CartV2Controller();

              await templateService.apiHandler({
                methodName: 'getCart',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsCartV2Controller_addToCart: Record<string, TsoaRoute.ParameterSchema> = {
                requestBody: {"in":"body","name":"requestBody","required":true,"ref":"AddToCartRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/cart/add',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(CartV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(CartV2Controller.prototype.addToCart)),

            async function CartV2Controller_addToCart(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsCartV2Controller_addToCart, request, response });

                const controller = new CartV2Controller();

              await templateService.apiHandler({
                methodName: 'addToCart',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsCartV2Controller_updateCartItem: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
                requestBody: {"in":"body","name":"requestBody","required":true,"ref":"UpdateCartItemRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.put('/cart/:id',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(CartV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(CartV2Controller.prototype.updateCartItem)),

            async function CartV2Controller_updateCartItem(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsCartV2Controller_updateCartItem, request, response });

                const controller = new CartV2Controller();

              await templateService.apiHandler({
                methodName: 'updateCartItem',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsCartV2Controller_removeCartItem: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.delete('/cart/:id',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(CartV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(CartV2Controller.prototype.removeCartItem)),

            async function CartV2Controller_removeCartItem(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsCartV2Controller_removeCartItem, request, response });

                const controller = new CartV2Controller();

              await templateService.apiHandler({
                methodName: 'removeCartItem',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsCartV2Controller_checkoutCart: Record<string, TsoaRoute.ParameterSchema> = {
                requestBody: {"in":"body","name":"requestBody","required":true,"ref":"CheckoutCartRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/cart/checkout',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(CartV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(CartV2Controller.prototype.checkoutCart)),

            async function CartV2Controller_checkoutCart(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsCartV2Controller_checkoutCart, request, response });

                const controller = new CartV2Controller();

              await templateService.apiHandler({
                methodName: 'checkoutCart',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsBuyOrdersV2Controller_createPurchase: Record<string, TsoaRoute.ParameterSchema> = {
                requestBody: {"in":"body","name":"requestBody","required":true,"ref":"CreateBuyOrderRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/buy-orders',
            authenticateMiddleware([{"verified":[]}]),
            ...(fetchMiddlewares<RequestHandler>(BuyOrdersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(BuyOrdersV2Controller.prototype.createPurchase)),

            async function BuyOrdersV2Controller_createPurchase(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsBuyOrdersV2Controller_createPurchase, request, response });

                const controller = new BuyOrdersV2Controller();

              await templateService.apiHandler({
                methodName: 'createPurchase',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsBuyOrdersV2Controller_createStandingBuyOrder: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"CreateTargetedBuyOrderRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/buy-orders/standing',
            authenticateMiddleware([{"verified":[]}]),
            ...(fetchMiddlewares<RequestHandler>(BuyOrdersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(BuyOrdersV2Controller.prototype.createStandingBuyOrder)),

            async function BuyOrdersV2Controller_createStandingBuyOrder(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsBuyOrdersV2Controller_createStandingBuyOrder, request, response });

                const controller = new BuyOrdersV2Controller();

              await templateService.apiHandler({
                methodName: 'createStandingBuyOrder',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsBuyOrdersV2Controller_searchBuyOrders: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                text: {"in":"query","name":"text","dataType":"string"},
                game_item_id: {"in":"query","name":"game_item_id","dataType":"string"},
                quality_tier_min: {"in":"query","name":"quality_tier_min","dataType":"double"},
                quality_tier_max: {"in":"query","name":"quality_tier_max","dataType":"double"},
                quality_value_min: {"in":"query","name":"quality_value_min","dataType":"double"},
                quality_value_max: {"in":"query","name":"quality_value_max","dataType":"double"},
                sort_by: {"in":"query","name":"sort_by","dataType":"string"},
                sort_order: {"in":"query","name":"sort_order","dataType":"union","subSchemas":[{"dataType":"enum","enums":["asc"]},{"dataType":"enum","enums":["desc"]}]},
                page: {"in":"query","name":"page","dataType":"double"},
                page_size: {"in":"query","name":"page_size","dataType":"double"},
        };
        app.get('/buy-orders/search',
            ...(fetchMiddlewares<RequestHandler>(BuyOrdersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(BuyOrdersV2Controller.prototype.searchBuyOrders)),

            async function BuyOrdersV2Controller_searchBuyOrders(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsBuyOrdersV2Controller_searchBuyOrders, request, response });

                const controller = new BuyOrdersV2Controller();

              await templateService.apiHandler({
                methodName: 'searchBuyOrders',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsBuyOrdersV2Controller_getMatchesForSeller: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                page: {"in":"query","name":"page","dataType":"double"},
                page_size: {"in":"query","name":"page_size","dataType":"double"},
        };
        app.get('/buy-orders/matches-for-seller',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(BuyOrdersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(BuyOrdersV2Controller.prototype.getMatchesForSeller)),

            async function BuyOrdersV2Controller_getMatchesForSeller(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsBuyOrdersV2Controller_getMatchesForSeller, request, response });

                const controller = new BuyOrdersV2Controller();

              await templateService.apiHandler({
                methodName: 'getMatchesForSeller',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsBuyOrdersV2Controller_getMyBuyOrders: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                status: {"in":"query","name":"status","dataType":"union","subSchemas":[{"dataType":"enum","enums":["active"]},{"dataType":"enum","enums":["fulfilled"]},{"dataType":"enum","enums":["cancelled"]},{"dataType":"enum","enums":["expired"]}]},
                page: {"in":"query","name":"page","dataType":"double"},
                page_size: {"in":"query","name":"page_size","dataType":"double"},
        };
        app.get('/buy-orders/mine',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(BuyOrdersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(BuyOrdersV2Controller.prototype.getMyBuyOrders)),

            async function BuyOrdersV2Controller_getMyBuyOrders(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsBuyOrdersV2Controller_getMyBuyOrders, request, response });

                const controller = new BuyOrdersV2Controller();

              await templateService.apiHandler({
                methodName: 'getMyBuyOrders',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsBuyOrdersV2Controller_getBuyOrderDetail: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
        };
        app.get('/buy-orders/:id',
            ...(fetchMiddlewares<RequestHandler>(BuyOrdersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(BuyOrdersV2Controller.prototype.getBuyOrderDetail)),

            async function BuyOrdersV2Controller_getBuyOrderDetail(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsBuyOrdersV2Controller_getBuyOrderDetail, request, response });

                const controller = new BuyOrdersV2Controller();

              await templateService.apiHandler({
                methodName: 'getBuyOrderDetail',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsBuyOrdersV2Controller_updateBuyOrder: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"UpdateStandingBuyOrderRequest"},
        };
        app.put('/buy-orders/:id',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(BuyOrdersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(BuyOrdersV2Controller.prototype.updateBuyOrder)),

            async function BuyOrdersV2Controller_updateBuyOrder(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsBuyOrdersV2Controller_updateBuyOrder, request, response });

                const controller = new BuyOrdersV2Controller();

              await templateService.apiHandler({
                methodName: 'updateBuyOrder',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsBuyOrdersV2Controller_cancelBuyOrder: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
        };
        app.delete('/buy-orders/:id',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(BuyOrdersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(BuyOrdersV2Controller.prototype.cancelBuyOrder)),

            async function BuyOrdersV2Controller_cancelBuyOrder(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsBuyOrdersV2Controller_cancelBuyOrder, request, response });

                const controller = new BuyOrdersV2Controller();

              await templateService.apiHandler({
                methodName: 'cancelBuyOrder',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsBuyOrdersV2Controller_getFulfillmentOptions: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
        };
        app.get('/buy-orders/:id/fulfillment-options',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(BuyOrdersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(BuyOrdersV2Controller.prototype.getFulfillmentOptions)),

            async function BuyOrdersV2Controller_getFulfillmentOptions(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsBuyOrdersV2Controller_getFulfillmentOptions, request, response });

                const controller = new BuyOrdersV2Controller();

              await templateService.apiHandler({
                methodName: 'getFulfillmentOptions',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsBuyOrdersV2Controller_fulfillBuyOrder: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"FulfillBuyOrderRequest"},
        };
        app.post('/buy-orders/:id/fulfill',
            authenticateMiddleware([{"verified":[]}]),
            ...(fetchMiddlewares<RequestHandler>(BuyOrdersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(BuyOrdersV2Controller.prototype.fulfillBuyOrder)),

            async function BuyOrdersV2Controller_fulfillBuyOrder(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsBuyOrdersV2Controller_fulfillBuyOrder, request, response });

                const controller = new BuyOrdersV2Controller();

              await templateService.apiHandler({
                methodName: 'fulfillBuyOrder',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsBuyOrdersV2Controller_declineBuyOrder: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"DeclineBuyOrderRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/buy-orders/decline',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(BuyOrdersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(BuyOrdersV2Controller.prototype.declineBuyOrder)),

            async function BuyOrdersV2Controller_declineBuyOrder(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsBuyOrdersV2Controller_declineBuyOrder, request, response });

                const controller = new BuyOrdersV2Controller();

              await templateService.apiHandler({
                methodName: 'declineBuyOrder',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAvailabilityV2Controller_getNextAvailable: Record<string, TsoaRoute.ParameterSchema> = {
                username: {"in":"query","name":"username","dataType":"string"},
                spectrum_id: {"in":"query","name":"spectrum_id","dataType":"string"},
        };
        app.get('/availability/next',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AvailabilityV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(AvailabilityV2Controller.prototype.getNextAvailable)),

            async function AvailabilityV2Controller_getNextAvailable(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAvailabilityV2Controller_getNextAvailable, request, response });

                const controller = new AvailabilityV2Controller();

              await templateService.apiHandler({
                methodName: 'getNextAvailable',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAuctionsV2Controller_getAuctionDetail: Record<string, TsoaRoute.ParameterSchema> = {
                listingId: {"in":"path","name":"listingId","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                page: {"in":"query","name":"page","dataType":"double"},
                page_size: {"in":"query","name":"page_size","dataType":"double"},
        };
        app.get('/auctions/:listingId',
            ...(fetchMiddlewares<RequestHandler>(AuctionsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(AuctionsV2Controller.prototype.getAuctionDetail)),

            async function AuctionsV2Controller_getAuctionDetail(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAuctionsV2Controller_getAuctionDetail, request, response });

                const controller = new AuctionsV2Controller();

              await templateService.apiHandler({
                methodName: 'getAuctionDetail',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAuctionsV2Controller_placeBid: Record<string, TsoaRoute.ParameterSchema> = {
                listingId: {"in":"path","name":"listingId","required":true,"dataType":"string"},
                requestBody: {"in":"body","name":"requestBody","required":true,"ref":"PlaceBidRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/auctions/:listingId/bids',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AuctionsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(AuctionsV2Controller.prototype.placeBid)),

            async function AuctionsV2Controller_placeBid(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAuctionsV2Controller_placeBid, request, response });

                const controller = new AuctionsV2Controller();

              await templateService.apiHandler({
                methodName: 'placeBid',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsOrgAnalyticsV2Controller_getOrgStats: Record<string, TsoaRoute.ParameterSchema> = {
                spectrum_id: {"in":"query","name":"spectrum_id","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/analytics/org-stats',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(OrgAnalyticsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(OrgAnalyticsV2Controller.prototype.getOrgStats)),

            async function OrgAnalyticsV2Controller_getOrgStats(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsOrgAnalyticsV2Controller_getOrgStats, request, response });

                const controller = new OrgAnalyticsV2Controller();

              await templateService.apiHandler({
                methodName: 'getOrgStats',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsOrgAnalyticsV2Controller_getOrgCustomers: Record<string, TsoaRoute.ParameterSchema> = {
                spectrum_id: {"in":"query","name":"spectrum_id","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/analytics/org-customers',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(OrgAnalyticsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(OrgAnalyticsV2Controller.prototype.getOrgCustomers)),

            async function OrgAnalyticsV2Controller_getOrgCustomers(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsOrgAnalyticsV2Controller_getOrgCustomers, request, response });

                const controller = new OrgAnalyticsV2Controller();

              await templateService.apiHandler({
                methodName: 'getOrgCustomers',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAnalyticsV2Controller_getPriceHistory: Record<string, TsoaRoute.ParameterSchema> = {
                game_item_id: {"in":"query","name":"game_item_id","required":true,"dataType":"string"},
                quality_tier: {"in":"query","name":"quality_tier","dataType":"double"},
                start_date: {"in":"query","name":"start_date","dataType":"string"},
                end_date: {"in":"query","name":"end_date","dataType":"string"},
                interval: {"in":"query","name":"interval","dataType":"union","subSchemas":[{"dataType":"enum","enums":["hour"]},{"dataType":"enum","enums":["day"]},{"dataType":"enum","enums":["week"]},{"dataType":"enum","enums":["month"]}]},
        };
        app.get('/analytics/price-history',
            ...(fetchMiddlewares<RequestHandler>(AnalyticsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(AnalyticsV2Controller.prototype.getPriceHistory)),

            async function AnalyticsV2Controller_getPriceHistory(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAnalyticsV2Controller_getPriceHistory, request, response });

                const controller = new AnalyticsV2Controller();

              await templateService.apiHandler({
                methodName: 'getPriceHistory',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAnalyticsV2Controller_getQualityDistribution: Record<string, TsoaRoute.ParameterSchema> = {
                game_item_id: {"in":"query","name":"game_item_id","required":true,"dataType":"string"},
                start_date: {"in":"query","name":"start_date","dataType":"string"},
                end_date: {"in":"query","name":"end_date","dataType":"string"},
        };
        app.get('/analytics/quality-distribution',
            ...(fetchMiddlewares<RequestHandler>(AnalyticsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(AnalyticsV2Controller.prototype.getQualityDistribution)),

            async function AnalyticsV2Controller_getQualityDistribution(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAnalyticsV2Controller_getQualityDistribution, request, response });

                const controller = new AnalyticsV2Controller();

              await templateService.apiHandler({
                methodName: 'getQualityDistribution',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAnalyticsV2Controller_getSellerStats: Record<string, TsoaRoute.ParameterSchema> = {
                shop_id: {"in":"query","name":"shop_id","dataType":"string"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/analytics/seller-stats',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AnalyticsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(AnalyticsV2Controller.prototype.getSellerStats)),

            async function AnalyticsV2Controller_getSellerStats(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAnalyticsV2Controller_getSellerStats, request, response });

                const controller = new AnalyticsV2Controller();

              await templateService.apiHandler({
                methodName: 'getSellerStats',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAnalyticsV2Controller_getListingStats: Record<string, TsoaRoute.ParameterSchema> = {
                shop_id: {"in":"query","name":"shop_id","dataType":"string"},
                limit: {"in":"query","name":"limit","dataType":"double"},
                request: {"in":"request","name":"request","dataType":"object"},
        };
        app.get('/analytics/listing-stats',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AnalyticsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(AnalyticsV2Controller.prototype.getListingStats)),

            async function AnalyticsV2Controller_getListingStats(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAnalyticsV2Controller_getListingStats, request, response });

                const controller = new AnalyticsV2Controller();

              await templateService.apiHandler({
                methodName: 'getListingStats',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsTestAccountsController_listTestAccounts: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/admin/test-accounts',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(TestAccountsController)),
            ...(fetchMiddlewares<RequestHandler>(TestAccountsController.prototype.listTestAccounts)),

            async function TestAccountsController_listTestAccounts(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsTestAccountsController_listTestAccounts, request, response });

                const controller = new TestAccountsController();

              await templateService.apiHandler({
                methodName: 'listTestAccounts',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsTestAccountsController_createTestAccount: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                body: {"in":"body","name":"body","required":true,"ref":"CreateTestAccountRequest"},
        };
        app.post('/admin/test-accounts',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(TestAccountsController)),
            ...(fetchMiddlewares<RequestHandler>(TestAccountsController.prototype.createTestAccount)),

            async function TestAccountsController_createTestAccount(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsTestAccountsController_createTestAccount, request, response });

                const controller = new TestAccountsController();

              await templateService.apiHandler({
                methodName: 'createTestAccount',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsTestAccountsController_deleteTestAccount: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                username: {"in":"path","name":"username","required":true,"dataType":"string"},
        };
        app.delete('/admin/test-accounts/:username',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(TestAccountsController)),
            ...(fetchMiddlewares<RequestHandler>(TestAccountsController.prototype.deleteTestAccount)),

            async function TestAccountsController_deleteTestAccount(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsTestAccountsController_deleteTestAccount, request, response });

                const controller = new TestAccountsController();

              await templateService.apiHandler({
                methodName: 'deleteTestAccount',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsFeatureFlagAdminController_updateConfig: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                body: {"in":"body","name":"body","required":true,"ref":"UpdateConfigRequest"},
        };
        app.put('/admin/feature-flags/config',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(FeatureFlagAdminController)),
            ...(fetchMiddlewares<RequestHandler>(FeatureFlagAdminController.prototype.updateConfig)),

            async function FeatureFlagAdminController_updateConfig(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsFeatureFlagAdminController_updateConfig, request, response });

                const controller = new FeatureFlagAdminController();

              await templateService.apiHandler({
                methodName: 'updateConfig',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsFeatureFlagAdminController_getStats: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/admin/feature-flags/stats',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(FeatureFlagAdminController)),
            ...(fetchMiddlewares<RequestHandler>(FeatureFlagAdminController.prototype.getStats)),

            async function FeatureFlagAdminController_getStats(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsFeatureFlagAdminController_getStats, request, response });

                const controller = new FeatureFlagAdminController();

              await templateService.apiHandler({
                methodName: 'getStats',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsFeatureFlagAdminController_getUserOverrides: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                page: {"in":"query","name":"page","dataType":"double"},
                pageSize: {"in":"query","name":"pageSize","dataType":"double"},
                search: {"in":"query","name":"search","dataType":"string"},
                flag_name: {"in":"query","name":"flag_name","dataType":"string"},
        };
        app.get('/admin/feature-flags/overrides',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(FeatureFlagAdminController)),
            ...(fetchMiddlewares<RequestHandler>(FeatureFlagAdminController.prototype.getUserOverrides)),

            async function FeatureFlagAdminController_getUserOverrides(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsFeatureFlagAdminController_getUserOverrides, request, response });

                const controller = new FeatureFlagAdminController();

              await templateService.apiHandler({
                methodName: 'getUserOverrides',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsFeatureFlagAdminController_setUserOverride: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                body: {"in":"body","name":"body","required":true,"ref":"SetUserOverrideRequest"},
        };
        app.post('/admin/feature-flags/overrides',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(FeatureFlagAdminController)),
            ...(fetchMiddlewares<RequestHandler>(FeatureFlagAdminController.prototype.setUserOverride)),

            async function FeatureFlagAdminController_setUserOverride(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsFeatureFlagAdminController_setUserOverride, request, response });

                const controller = new FeatureFlagAdminController();

              await templateService.apiHandler({
                methodName: 'setUserOverride',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsFeatureFlagAdminController_removeUserOverride: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                username: {"in":"path","name":"username","required":true,"dataType":"string"},
                flag_name: {"in":"query","name":"flag_name","dataType":"string"},
        };
        app.delete('/admin/feature-flags/overrides/:username',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(FeatureFlagAdminController)),
            ...(fetchMiddlewares<RequestHandler>(FeatureFlagAdminController.prototype.removeUserOverride)),

            async function FeatureFlagAdminController_removeUserOverride(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsFeatureFlagAdminController_removeUserOverride, request, response });

                const controller = new FeatureFlagAdminController();

              await templateService.apiHandler({
                methodName: 'removeUserOverride',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminStorefrontEnquiriesController_listStorefrontEnquiries: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                status: {"in":"query","name":"status","ref":"EnquiryStatus"},
                page: {"in":"query","name":"page","dataType":"double"},
                page_size: {"in":"query","name":"page_size","dataType":"double"},
        };
        app.get('/admin/storefront-enquiries',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminStorefrontEnquiriesController)),
            ...(fetchMiddlewares<RequestHandler>(AdminStorefrontEnquiriesController.prototype.listStorefrontEnquiries)),

            async function AdminStorefrontEnquiriesController_listStorefrontEnquiries(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminStorefrontEnquiriesController_listStorefrontEnquiries, request, response });

                const controller = new AdminStorefrontEnquiriesController();

              await templateService.apiHandler({
                methodName: 'listStorefrontEnquiries',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminStorefrontEnquiriesController_updateStorefrontEnquiry: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                enquiry_id: {"in":"path","name":"enquiry_id","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"UpdateStorefrontEnquiryRequest"},
        };
        app.patch('/admin/storefront-enquiries/:enquiry_id',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminStorefrontEnquiriesController)),
            ...(fetchMiddlewares<RequestHandler>(AdminStorefrontEnquiriesController.prototype.updateStorefrontEnquiry)),

            async function AdminStorefrontEnquiriesController_updateStorefrontEnquiry(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminStorefrontEnquiriesController_updateStorefrontEnquiry, request, response });

                const controller = new AdminStorefrontEnquiriesController();

              await templateService.apiHandler({
                methodName: 'updateStorefrontEnquiry',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminStillSellingCampaignController_getStillSellingCampaign: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                locale: {"in":"query","name":"locale","ref":"StillSellingLocale"},
        };
        app.get('/admin/dm-campaigns/still-selling',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminStillSellingCampaignController)),
            ...(fetchMiddlewares<RequestHandler>(AdminStillSellingCampaignController.prototype.getStillSellingCampaign)),

            async function AdminStillSellingCampaignController_getStillSellingCampaign(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminStillSellingCampaignController_getStillSellingCampaign, request, response });

                const controller = new AdminStillSellingCampaignController();

              await templateService.apiHandler({
                methodName: 'getStillSellingCampaign',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminStillSellingCampaignController_sendStillSellingCampaign: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                body: {"in":"body","name":"body","required":true,"ref":"StillSellingSendRequest"},
        };
        app.post('/admin/dm-campaigns/still-selling/send',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminStillSellingCampaignController)),
            ...(fetchMiddlewares<RequestHandler>(AdminStillSellingCampaignController.prototype.sendStillSellingCampaign)),

            async function AdminStillSellingCampaignController_sendStillSellingCampaign(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminStillSellingCampaignController_sendStillSellingCampaign, request, response });

                const controller = new AdminStillSellingCampaignController();

              await templateService.apiHandler({
                methodName: 'sendStillSellingCampaign',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminStillSellingCampaignController_stopStillSellingCampaign: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/admin/dm-campaigns/still-selling/stop',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminStillSellingCampaignController)),
            ...(fetchMiddlewares<RequestHandler>(AdminStillSellingCampaignController.prototype.stopStillSellingCampaign)),

            async function AdminStillSellingCampaignController_stopStillSellingCampaign(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminStillSellingCampaignController_stopStillSellingCampaign, request, response });

                const controller = new AdminStillSellingCampaignController();

              await templateService.apiHandler({
                methodName: 'stopStillSellingCampaign',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminStillSellingCampaignController_sendStillSellingTestDm: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                body: {"in":"body","name":"body","required":true,"ref":"StillSellingTestRequest"},
        };
        app.post('/admin/dm-campaigns/still-selling/test',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminStillSellingCampaignController)),
            ...(fetchMiddlewares<RequestHandler>(AdminStillSellingCampaignController.prototype.sendStillSellingTestDm)),

            async function AdminStillSellingCampaignController_sendStillSellingTestDm(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminStillSellingCampaignController_sendStillSellingTestDm, request, response });

                const controller = new AdminStillSellingCampaignController();

              await templateService.apiHandler({
                methodName: 'sendStillSellingTestDm',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminSpectrumMigrationController_getSpectrumMigrationStatus: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/admin/spectrum-migration/status',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminSpectrumMigrationController)),
            ...(fetchMiddlewares<RequestHandler>(AdminSpectrumMigrationController.prototype.getSpectrumMigrationStatus)),

            async function AdminSpectrumMigrationController_getSpectrumMigrationStatus(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminSpectrumMigrationController_getSpectrumMigrationStatus, request, response });

                const controller = new AdminSpectrumMigrationController();

              await templateService.apiHandler({
                methodName: 'getSpectrumMigrationStatus',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminSpectrumMigrationController_simulateSpectrumMigration: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                body: {"in":"body","name":"body","required":true,"ref":"SpectrumMigrationSimulateRequest"},
        };
        app.post('/admin/spectrum-migration/simulate',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminSpectrumMigrationController)),
            ...(fetchMiddlewares<RequestHandler>(AdminSpectrumMigrationController.prototype.simulateSpectrumMigration)),

            async function AdminSpectrumMigrationController_simulateSpectrumMigration(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminSpectrumMigrationController_simulateSpectrumMigration, request, response });

                const controller = new AdminSpectrumMigrationController();

              await templateService.apiHandler({
                methodName: 'simulateSpectrumMigration',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminSpectrumMigrationController_runSpectrumMigration: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                body: {"in":"body","name":"body","required":true,"ref":"SpectrumMigrationRunRequest"},
        };
        app.post('/admin/spectrum-migration/migrate',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminSpectrumMigrationController)),
            ...(fetchMiddlewares<RequestHandler>(AdminSpectrumMigrationController.prototype.runSpectrumMigration)),

            async function AdminSpectrumMigrationController_runSpectrumMigration(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminSpectrumMigrationController_runSpectrumMigration, request, response });

                const controller = new AdminSpectrumMigrationController();

              await templateService.apiHandler({
                methodName: 'runSpectrumMigration',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminSpectrumMigrationController_rollbackSpectrumMigration: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                body: {"in":"body","name":"body","required":true,"ref":"SpectrumMigrationRollbackRequest"},
        };
        app.post('/admin/spectrum-migration/rollback',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminSpectrumMigrationController)),
            ...(fetchMiddlewares<RequestHandler>(AdminSpectrumMigrationController.prototype.rollbackSpectrumMigration)),

            async function AdminSpectrumMigrationController_rollbackSpectrumMigration(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminSpectrumMigrationController_rollbackSpectrumMigration, request, response });

                const controller = new AdminSpectrumMigrationController();

              await templateService.apiHandler({
                methodName: 'rollbackSpectrumMigration',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminSiteController_getAdminActivity: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/admin/activity',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminSiteController)),
            ...(fetchMiddlewares<RequestHandler>(AdminSiteController.prototype.getAdminActivity)),

            async function AdminSiteController_getAdminActivity(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminSiteController_getAdminActivity, request, response });

                const controller = new AdminSiteController();

              await templateService.apiHandler({
                methodName: 'getAdminActivity',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminSiteController_getAdminUsers: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                page: {"in":"query","name":"page","dataType":"double"},
                page_size: {"in":"query","name":"page_size","dataType":"double"},
                role: {"in":"query","name":"role","ref":"SiteRole"},
                banned: {"in":"query","name":"banned","dataType":"boolean"},
                rsi_confirmed: {"in":"query","name":"rsi_confirmed","dataType":"boolean"},
                sort_by: {"in":"query","name":"sort_by","ref":"AdminUserSortField"},
                sort_order: {"in":"query","name":"sort_order","dataType":"union","subSchemas":[{"dataType":"enum","enums":["asc"]},{"dataType":"enum","enums":["desc"]}]},
        };
        app.get('/admin/users',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminSiteController)),
            ...(fetchMiddlewares<RequestHandler>(AdminSiteController.prototype.getAdminUsers)),

            async function AdminSiteController_getAdminUsers(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminSiteController_getAdminUsers, request, response });

                const controller = new AdminSiteController();

              await templateService.apiHandler({
                methodName: 'getAdminUsers',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminSiteController_getAdminMembershipAnalytics: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/admin/membership/analytics',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminSiteController)),
            ...(fetchMiddlewares<RequestHandler>(AdminSiteController.prototype.getAdminMembershipAnalytics)),

            async function AdminSiteController_getAdminMembershipAnalytics(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminSiteController_getAdminMembershipAnalytics, request, response });

                const controller = new AdminSiteController();

              await templateService.apiHandler({
                methodName: 'getAdminMembershipAnalytics',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminSiteController_getAdminOfferAnalytics: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/admin/offers/analytics',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminSiteController)),
            ...(fetchMiddlewares<RequestHandler>(AdminSiteController.prototype.getAdminOfferAnalytics)),

            async function AdminSiteController_getAdminOfferAnalytics(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminSiteController_getAdminOfferAnalytics, request, response });

                const controller = new AdminSiteController();

              await templateService.apiHandler({
                methodName: 'getAdminOfferAnalytics',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminSiteController_getAdminAuditLogs: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                page: {"in":"query","name":"page","dataType":"double"},
                page_size: {"in":"query","name":"page_size","dataType":"double"},
                action: {"in":"query","name":"action","dataType":"string"},
                subject_type: {"in":"query","name":"subject_type","dataType":"string"},
                subject_id: {"in":"query","name":"subject_id","dataType":"string"},
                actor_id: {"in":"query","name":"actor_id","dataType":"string"},
                start_date: {"in":"query","name":"start_date","dataType":"string"},
                end_date: {"in":"query","name":"end_date","dataType":"string"},
        };
        app.get('/admin/audit-logs',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminSiteController)),
            ...(fetchMiddlewares<RequestHandler>(AdminSiteController.prototype.getAdminAuditLogs)),

            async function AdminSiteController_getAdminAuditLogs(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminSiteController_getAdminAuditLogs, request, response });

                const controller = new AdminSiteController();

              await templateService.apiHandler({
                methodName: 'getAdminAuditLogs',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminSiteController_postAdminTestNotification: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                body: {"in":"body","name":"body","required":true,"ref":"AdminTestNotificationRequest"},
        };
        app.post('/admin/notifications/test',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminSiteController)),
            ...(fetchMiddlewares<RequestHandler>(AdminSiteController.prototype.postAdminTestNotification)),

            async function AdminSiteController_postAdminTestNotification(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminSiteController_postAdminTestNotification, request, response });

                const controller = new AdminSiteController();

              await templateService.apiHandler({
                methodName: 'postAdminTestNotification',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminSellerReachabilityController_getSellerReachability: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/admin/seller-reachability',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminSellerReachabilityController)),
            ...(fetchMiddlewares<RequestHandler>(AdminSellerReachabilityController.prototype.getSellerReachability)),

            async function AdminSellerReachabilityController_getSellerReachability(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminSellerReachabilityController_getSellerReachability, request, response });

                const controller = new AdminSellerReachabilityController();

              await templateService.apiHandler({
                methodName: 'getSellerReachability',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminPremiumController_listOrgPremiumTiers: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                page: {"in":"query","name":"page","dataType":"double"},
                page_size: {"in":"query","name":"page_size","dataType":"double"},
        };
        app.get('/admin/premium',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminPremiumController)),
            ...(fetchMiddlewares<RequestHandler>(AdminPremiumController.prototype.listOrgPremiumTiers)),

            async function AdminPremiumController_listOrgPremiumTiers(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminPremiumController_listOrgPremiumTiers, request, response });

                const controller = new AdminPremiumController();

              await templateService.apiHandler({
                methodName: 'listOrgPremiumTiers',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminPremiumController_getOrgPremiumTier: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                spectrum_id: {"in":"path","name":"spectrum_id","required":true,"dataType":"string"},
        };
        app.get('/admin/premium/:spectrum_id',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminPremiumController)),
            ...(fetchMiddlewares<RequestHandler>(AdminPremiumController.prototype.getOrgPremiumTier)),

            async function AdminPremiumController_getOrgPremiumTier(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminPremiumController_getOrgPremiumTier, request, response });

                const controller = new AdminPremiumController();

              await templateService.apiHandler({
                methodName: 'getOrgPremiumTier',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminPremiumController_setOrgPremiumTier: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                spectrum_id: {"in":"path","name":"spectrum_id","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"SetOrgPremiumRequest"},
        };
        app.put('/admin/premium/:spectrum_id',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminPremiumController)),
            ...(fetchMiddlewares<RequestHandler>(AdminPremiumController.prototype.setOrgPremiumTier)),

            async function AdminPremiumController_setOrgPremiumTier(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminPremiumController_setOrgPremiumTier, request, response });

                const controller = new AdminPremiumController();

              await templateService.apiHandler({
                methodName: 'setOrgPremiumTier',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminPremiumController_setOrgPremiumDomain: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                spectrum_id: {"in":"path","name":"spectrum_id","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"SetOrgPremiumDomainRequest"},
        };
        app.patch('/admin/premium/:spectrum_id/domain',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminPremiumController)),
            ...(fetchMiddlewares<RequestHandler>(AdminPremiumController.prototype.setOrgPremiumDomain)),

            async function AdminPremiumController_setOrgPremiumDomain(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminPremiumController_setOrgPremiumDomain, request, response });

                const controller = new AdminPremiumController();

              await templateService.apiHandler({
                methodName: 'setOrgPremiumDomain',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminPremiumController_revokeOrgPremiumTier: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                spectrum_id: {"in":"path","name":"spectrum_id","required":true,"dataType":"string"},
        };
        app.delete('/admin/premium/:spectrum_id',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminPremiumController)),
            ...(fetchMiddlewares<RequestHandler>(AdminPremiumController.prototype.revokeOrgPremiumTier)),

            async function AdminPremiumController_revokeOrgPremiumTier(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminPremiumController_revokeOrgPremiumTier, request, response });

                const controller = new AdminPremiumController();

              await templateService.apiHandler({
                methodName: 'revokeOrgPremiumTier',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminOrdersV2Controller_listAdminOrders: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                status: {"in":"query","name":"status","ref":"AdminOrderSearchStatus"},
                unassigned: {"in":"query","name":"unassigned","dataType":"boolean"},
                page: {"in":"query","name":"page","dataType":"double"},
                page_size: {"in":"query","name":"page_size","dataType":"double"},
                sort_method: {"in":"query","name":"sort_method","ref":"AdminOrderSortMethod"},
                reverse_sort: {"in":"query","name":"reverse_sort","dataType":"boolean"},
                buyer_username: {"in":"query","name":"buyer_username","dataType":"string"},
                seller_username: {"in":"query","name":"seller_username","dataType":"string"},
                has_market_listings: {"in":"query","name":"has_market_listings","dataType":"boolean"},
                has_service: {"in":"query","name":"has_service","dataType":"boolean"},
                include_test: {"in":"query","name":"include_test","dataType":"boolean"},
        };
        app.get('/admin/orders',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminOrdersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(AdminOrdersV2Controller.prototype.listAdminOrders)),

            async function AdminOrdersV2Controller_listAdminOrders(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminOrdersV2Controller_listAdminOrders, request, response });

                const controller = new AdminOrdersV2Controller();

              await templateService.apiHandler({
                methodName: 'listAdminOrders',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminOrdersV2Controller_getAdminOrderAnalytics: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                include_test: {"in":"query","name":"include_test","dataType":"boolean"},
        };
        app.get('/admin/orders/analytics',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminOrdersV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(AdminOrdersV2Controller.prototype.getAdminOrderAnalytics)),

            async function AdminOrdersV2Controller_getAdminOrderAnalytics(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminOrdersV2Controller_getAdminOrderAnalytics, request, response });

                const controller = new AdminOrdersV2Controller();

              await templateService.apiHandler({
                methodName: 'getAdminOrderAnalytics',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminModerationController_listContentReports: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                page: {"in":"query","name":"page","dataType":"double"},
                page_size: {"in":"query","name":"page_size","dataType":"double"},
                status: {"in":"query","name":"status","ref":"ContentReportStatus"},
                reporter_id: {"in":"query","name":"reporter_id","dataType":"string"},
        };
        app.get('/admin/moderation/reports',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminModerationController)),
            ...(fetchMiddlewares<RequestHandler>(AdminModerationController.prototype.listContentReports)),

            async function AdminModerationController_listContentReports(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminModerationController_listContentReports, request, response });

                const controller = new AdminModerationController();

              await templateService.apiHandler({
                methodName: 'listContentReports',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminModerationController_updateContentReport: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                report_id: {"in":"path","name":"report_id","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"UpdateContentReportRequest"},
        };
        app.put('/admin/moderation/reports/:report_id',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminModerationController)),
            ...(fetchMiddlewares<RequestHandler>(AdminModerationController.prototype.updateContentReport)),

            async function AdminModerationController_updateContentReport(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminModerationController_updateContentReport, request, response });

                const controller = new AdminModerationController();

              await templateService.apiHandler({
                methodName: 'updateContentReport',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminIdentityController_searchIdentityUsers: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                q: {"in":"query","name":"q","required":true,"dataType":"string"},
        };
        app.get('/admin/identity/users',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminIdentityController)),
            ...(fetchMiddlewares<RequestHandler>(AdminIdentityController.prototype.searchIdentityUsers)),

            async function AdminIdentityController_searchIdentityUsers(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminIdentityController_searchIdentityUsers, request, response });

                const controller = new AdminIdentityController();

              await templateService.apiHandler({
                methodName: 'searchIdentityUsers',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminIdentityController_getIdentityUser: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                user_id: {"in":"path","name":"user_id","required":true,"dataType":"string"},
        };
        app.get('/admin/identity/users/:user_id',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminIdentityController)),
            ...(fetchMiddlewares<RequestHandler>(AdminIdentityController.prototype.getIdentityUser)),

            async function AdminIdentityController_getIdentityUser(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminIdentityController_getIdentityUser, request, response });

                const controller = new AdminIdentityController();

              await templateService.apiHandler({
                methodName: 'getIdentityUser',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminIdentityController_releaseIdentityUsername: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                user_id: {"in":"path","name":"user_id","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"IdentityActionRequest"},
        };
        app.post('/admin/identity/users/:user_id/release-username',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminIdentityController)),
            ...(fetchMiddlewares<RequestHandler>(AdminIdentityController.prototype.releaseIdentityUsername)),

            async function AdminIdentityController_releaseIdentityUsername(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminIdentityController_releaseIdentityUsername, request, response });

                const controller = new AdminIdentityController();

              await templateService.apiHandler({
                methodName: 'releaseIdentityUsername',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminIdentityController_unlinkIdentityDiscord: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                user_id: {"in":"path","name":"user_id","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"UnlinkDiscordRequest"},
        };
        app.post('/admin/identity/users/:user_id/unlink-discord',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminIdentityController)),
            ...(fetchMiddlewares<RequestHandler>(AdminIdentityController.prototype.unlinkIdentityDiscord)),

            async function AdminIdentityController_unlinkIdentityDiscord(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminIdentityController_unlinkIdentityDiscord, request, response });

                const controller = new AdminIdentityController();

              await templateService.apiHandler({
                methodName: 'unlinkIdentityDiscord',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminIdentityController_fixIdentitySpectrum: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                user_id: {"in":"path","name":"user_id","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"SpectrumFixRequest"},
        };
        app.post('/admin/identity/users/:user_id/spectrum',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminIdentityController)),
            ...(fetchMiddlewares<RequestHandler>(AdminIdentityController.prototype.fixIdentitySpectrum)),

            async function AdminIdentityController_fixIdentitySpectrum(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminIdentityController_fixIdentitySpectrum, request, response });

                const controller = new AdminIdentityController();

              await templateService.apiHandler({
                methodName: 'fixIdentitySpectrum',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminIdentityController_deactivateIdentityUser: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                user_id: {"in":"path","name":"user_id","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"IdentityActionRequest"},
        };
        app.post('/admin/identity/users/:user_id/deactivate',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminIdentityController)),
            ...(fetchMiddlewares<RequestHandler>(AdminIdentityController.prototype.deactivateIdentityUser)),

            async function AdminIdentityController_deactivateIdentityUser(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminIdentityController_deactivateIdentityUser, request, response });

                const controller = new AdminIdentityController();

              await templateService.apiHandler({
                methodName: 'deactivateIdentityUser',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminIdentityController_reactivateIdentityUser: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                user_id: {"in":"path","name":"user_id","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"IdentityActionRequest"},
        };
        app.post('/admin/identity/users/:user_id/reactivate',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminIdentityController)),
            ...(fetchMiddlewares<RequestHandler>(AdminIdentityController.prototype.reactivateIdentityUser)),

            async function AdminIdentityController_reactivateIdentityUser(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminIdentityController_reactivateIdentityUser, request, response });

                const controller = new AdminIdentityController();

              await templateService.apiHandler({
                methodName: 'reactivateIdentityUser',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminController_importGameData: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/admin/import-game-data',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminController)),
            ...(fetchMiddlewares<RequestHandler>(AdminController.prototype.importGameData)),

            async function AdminController_importGameData(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminController_importGameData, request, response });

                const controller = new AdminController();

              await templateService.apiHandler({
                methodName: 'importGameData',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminController_listGameDataImportJobs: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/admin/import-game-data',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminController)),
            ...(fetchMiddlewares<RequestHandler>(AdminController.prototype.listGameDataImportJobs)),

            async function AdminController_listGameDataImportJobs(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminController_listGameDataImportJobs, request, response });

                const controller = new AdminController();

              await templateService.apiHandler({
                methodName: 'listGameDataImportJobs',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminController_getImportJobStatus: Record<string, TsoaRoute.ParameterSchema> = {
                jobId: {"in":"path","name":"jobId","required":true,"dataType":"string"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/admin/import-game-data/:jobId',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminController)),
            ...(fetchMiddlewares<RequestHandler>(AdminController.prototype.getImportJobStatus)),

            async function AdminController_getImportJobStatus(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminController_getImportJobStatus, request, response });

                const controller = new AdminController();

              await templateService.apiHandler({
                methodName: 'getImportJobStatus',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminController_getPagesDeployHookStatus: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/admin/pages-deploy-hook',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminController)),
            ...(fetchMiddlewares<RequestHandler>(AdminController.prototype.getPagesDeployHookStatus)),

            async function AdminController_getPagesDeployHookStatus(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminController_getPagesDeployHookStatus, request, response });

                const controller = new AdminController();

              await templateService.apiHandler({
                methodName: 'getPagesDeployHookStatus',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminController_expireAllListings: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/admin/expire-all-listings',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminController)),
            ...(fetchMiddlewares<RequestHandler>(AdminController.prototype.expireAllListings)),

            async function AdminController_expireAllListings(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminController_expireAllListings, request, response });

                const controller = new AdminController();

              await templateService.apiHandler({
                methodName: 'expireAllListings',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminController_getLastWipe: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/admin/last-wipe',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminController)),
            ...(fetchMiddlewares<RequestHandler>(AdminController.prototype.getLastWipe)),

            async function AdminController_getLastWipe(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminController_getLastWipe, request, response });

                const controller = new AdminController();

              await templateService.apiHandler({
                methodName: 'getLastWipe',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminController_getActiveListingCount: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/admin/active-listing-count',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminController)),
            ...(fetchMiddlewares<RequestHandler>(AdminController.prototype.getActiveListingCount)),

            async function AdminController_getActiveListingCount(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminController_getActiveListingCount, request, response });

                const controller = new AdminController();

              await templateService.apiHandler({
                methodName: 'getActiveListingCount',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminAlertsV2Controller_listAdminAlerts: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                page: {"in":"query","name":"page","dataType":"double"},
                pageSize: {"in":"query","name":"pageSize","dataType":"double"},
                target_type: {"in":"query","name":"target_type","ref":"AdminAlertTargetType"},
                active: {"in":"query","name":"active","dataType":"boolean"},
        };
        app.get('/admin/alerts',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminAlertsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(AdminAlertsV2Controller.prototype.listAdminAlerts)),

            async function AdminAlertsV2Controller_listAdminAlerts(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminAlertsV2Controller_listAdminAlerts, request, response });

                const controller = new AdminAlertsV2Controller();

              await templateService.apiHandler({
                methodName: 'listAdminAlerts',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminAlertsV2Controller_createAdminAlert: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                body: {"in":"body","name":"body","required":true,"ref":"AdminAlertCreateRequest"},
        };
        app.post('/admin/alerts',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminAlertsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(AdminAlertsV2Controller.prototype.createAdminAlert)),

            async function AdminAlertsV2Controller_createAdminAlert(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminAlertsV2Controller_createAdminAlert, request, response });

                const controller = new AdminAlertsV2Controller();

              await templateService.apiHandler({
                methodName: 'createAdminAlert',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminAlertsV2Controller_previewAdminAlertAudience: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                target_type: {"in":"query","name":"target_type","required":true,"ref":"AdminAlertTargetType"},
                target_spectrum_id: {"in":"query","name":"target_spectrum_id","dataType":"string"},
        };
        app.get('/admin/alerts/preview',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminAlertsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(AdminAlertsV2Controller.prototype.previewAdminAlertAudience)),

            async function AdminAlertsV2Controller_previewAdminAlertAudience(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminAlertsV2Controller_previewAdminAlertAudience, request, response });

                const controller = new AdminAlertsV2Controller();

              await templateService.apiHandler({
                methodName: 'previewAdminAlertAudience',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminAlertsV2Controller_getAdminAlert: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                alert_id: {"in":"path","name":"alert_id","required":true,"dataType":"string"},
        };
        app.get('/admin/alerts/:alert_id',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminAlertsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(AdminAlertsV2Controller.prototype.getAdminAlert)),

            async function AdminAlertsV2Controller_getAdminAlert(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminAlertsV2Controller_getAdminAlert, request, response });

                const controller = new AdminAlertsV2Controller();

              await templateService.apiHandler({
                methodName: 'getAdminAlert',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminAlertsV2Controller_updateAdminAlert: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                alert_id: {"in":"path","name":"alert_id","required":true,"dataType":"string"},
                body: {"in":"body","name":"body","required":true,"ref":"AdminAlertUpdateRequest"},
        };
        app.patch('/admin/alerts/:alert_id',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminAlertsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(AdminAlertsV2Controller.prototype.updateAdminAlert)),

            async function AdminAlertsV2Controller_updateAdminAlert(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminAlertsV2Controller_updateAdminAlert, request, response });

                const controller = new AdminAlertsV2Controller();

              await templateService.apiHandler({
                methodName: 'updateAdminAlert',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAdminAlertsV2Controller_deleteAdminAlert: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
                alert_id: {"in":"path","name":"alert_id","required":true,"dataType":"string"},
        };
        app.delete('/admin/alerts/:alert_id',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AdminAlertsV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(AdminAlertsV2Controller.prototype.deleteAdminAlert)),

            async function AdminAlertsV2Controller_deleteAdminAlert(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAdminAlertsV2Controller_deleteAdminAlert, request, response });

                const controller = new AdminAlertsV2Controller();

              await templateService.apiHandler({
                methodName: 'deleteAdminAlert',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAccountPrivacyV2Controller_getAccountPrivacy: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/accounts/privacy',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AccountPrivacyV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(AccountPrivacyV2Controller.prototype.getAccountPrivacy)),

            async function AccountPrivacyV2Controller_getAccountPrivacy(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAccountPrivacyV2Controller_getAccountPrivacy, request, response });

                const controller = new AccountPrivacyV2Controller();

              await templateService.apiHandler({
                methodName: 'getAccountPrivacy',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAccountPrivacyV2Controller_updateAccountPrivacy: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"UpdateAccountPrivacyRequest"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.put('/accounts/privacy',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AccountPrivacyV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(AccountPrivacyV2Controller.prototype.updateAccountPrivacy)),

            async function AccountPrivacyV2Controller_updateAccountPrivacy(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAccountPrivacyV2Controller_updateAccountPrivacy, request, response });

                const controller = new AccountPrivacyV2Controller();

              await templateService.apiHandler({
                methodName: 'updateAccountPrivacy',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAccountDeletionV2Controller_requestDeletion: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"RequestDeletionBody"},
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/accounts/delete',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AccountDeletionV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(AccountDeletionV2Controller.prototype.requestDeletion)),

            async function AccountDeletionV2Controller_requestDeletion(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAccountDeletionV2Controller_requestDeletion, request, response });

                const controller = new AccountDeletionV2Controller();

              await templateService.apiHandler({
                methodName: 'requestDeletion',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAccountDeletionV2Controller_cancelDeletion: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.post('/accounts/cancel-deletion',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AccountDeletionV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(AccountDeletionV2Controller.prototype.cancelDeletion)),

            async function AccountDeletionV2Controller_cancelDeletion(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAccountDeletionV2Controller_cancelDeletion, request, response });

                const controller = new AccountDeletionV2Controller();

              await templateService.apiHandler({
                methodName: 'cancelDeletion',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAccountDeletionV2Controller_getDeletionStatus: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/accounts/deletion-status',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AccountDeletionV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(AccountDeletionV2Controller.prototype.getDeletionStatus)),

            async function AccountDeletionV2Controller_getDeletionStatus(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAccountDeletionV2Controller_getDeletionStatus, request, response });

                const controller = new AccountDeletionV2Controller();

              await templateService.apiHandler({
                methodName: 'getDeletionStatus',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAccountDeletionV2Controller_preDeletionCheck: Record<string, TsoaRoute.ParameterSchema> = {
                request: {"in":"request","name":"request","required":true,"dataType":"object"},
        };
        app.get('/accounts/deletion-precheck',
            authenticateMiddleware([{"loggedin":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AccountDeletionV2Controller)),
            ...(fetchMiddlewares<RequestHandler>(AccountDeletionV2Controller.prototype.preDeletionCheck)),

            async function AccountDeletionV2Controller_preDeletionCheck(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAccountDeletionV2Controller_preDeletionCheck, request, response });

                const controller = new AccountDeletionV2Controller();

              await templateService.apiHandler({
                methodName: 'preDeletionCheck',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa


    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

    function authenticateMiddleware(security: TsoaRoute.Security[] = []) {
        return async function runAuthenticationMiddleware(request: any, response: any, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            // keep track of failed auth attempts so we can hand back the most
            // recent one.  This behavior was previously existing so preserving it
            // here
            const failedAttempts: any[] = [];
            const pushAndRethrow = (error: any) => {
                failedAttempts.push(error);
                throw error;
            };

            const secMethodOrPromises: Promise<any>[] = [];
            for (const secMethod of security) {
                if (Object.keys(secMethod).length > 1) {
                    const secMethodAndPromises: Promise<any>[] = [];

                    for (const name in secMethod) {
                        secMethodAndPromises.push(
                            expressAuthenticationRecasted(request, name, secMethod[name], response)
                                .catch(pushAndRethrow)
                        );
                    }

                    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

                    secMethodOrPromises.push(Promise.all(secMethodAndPromises)
                        .then(users => { return users[0]; }));
                } else {
                    for (const name in secMethod) {
                        secMethodOrPromises.push(
                            expressAuthenticationRecasted(request, name, secMethod[name], response)
                                .catch(pushAndRethrow)
                        );
                    }
                }
            }

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            try {
                request['user'] = await Promise.any(secMethodOrPromises);

                // Response was sent in middleware, abort
                if (response.writableEnded) {
                    return;
                }

                next();
            }
            catch(err) {
                // Show most recent error as response
                const error = failedAttempts.pop();
                error.status = error.status || 401;

                // Response was sent in middleware, abort
                if (response.writableEnded) {
                    return;
                }
                next(error);
            }

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        }
    }

    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
}

// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
