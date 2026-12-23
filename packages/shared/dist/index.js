"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ROLE_RANK = exports.UpdateObjectInputSchema = exports.CreateObjectInputSchema = exports.BoardObjectSchema = exports.BoardObjectTypeSchema = exports.ThemePreferenceSchema = exports.ThemePreference = exports.THEME_PREFERENCES = exports.AssignableRoleSchema = exports.RoleSchema = exports.Role = exports.ASSIGNABLE_ROLES = exports.ROLES = void 0;
exports.hasRole = hasRole;
const zod_1 = require("zod");
exports.ROLES = ['owner', 'editor', 'commenter', 'viewer'];
exports.ASSIGNABLE_ROLES = ['editor', 'commenter', 'viewer'];
exports.Role = {
    OWNER: 'owner',
    EDITOR: 'editor',
    COMMENTER: 'commenter',
    VIEWER: 'viewer',
};
exports.RoleSchema = zod_1.z.enum(exports.ROLES);
exports.AssignableRoleSchema = zod_1.z.enum(exports.ASSIGNABLE_ROLES);
exports.THEME_PREFERENCES = ['system', 'light', 'dark'];
exports.ThemePreference = {
    SYSTEM: 'system',
    LIGHT: 'light',
    DARK: 'dark',
};
exports.ThemePreferenceSchema = zod_1.z.enum(exports.THEME_PREFERENCES);
exports.BoardObjectTypeSchema = zod_1.z.enum([
    'sticky',
    'rect',
    'diamond',
    'ellipse',
    'text',
    'connector',
    'frame',
]);
exports.BoardObjectSchema = zod_1.z.object({
    id: zod_1.z.string(),
    type: exports.BoardObjectTypeSchema,
    x: zod_1.z.number(),
    y: zod_1.z.number(),
    w: zod_1.z.number().default(160),
    h: zod_1.z.number().default(120),
    rotation: zod_1.z.number().optional(),
    text: zod_1.z.string().default(''),
    fill: zod_1.z.string().optional(),
    stroke: zod_1.z.string().optional(),
    fromId: zod_1.z.string().optional(),
    toId: zod_1.z.string().optional(),
    zIndex: zod_1.z.number().optional(),
    createdBy: zod_1.z.string().optional(),
    updatedAt: zod_1.z.number().optional(),
});
exports.CreateObjectInputSchema = zod_1.z.object({
    id: zod_1.z.string().optional(),
    type: exports.BoardObjectTypeSchema,
    x: zod_1.z.number(),
    y: zod_1.z.number(),
    w: zod_1.z.number().default(160),
    h: zod_1.z.number().default(120),
    rotation: zod_1.z.number().optional(),
    text: zod_1.z.string().default(''),
    fill: zod_1.z.string().optional(),
    stroke: zod_1.z.string().optional(),
    fromId: zod_1.z.string().optional(),
    toId: zod_1.z.string().optional(),
    zIndex: zod_1.z.number().optional(),
});
exports.UpdateObjectInputSchema = exports.CreateObjectInputSchema.partial();
exports.ROLE_RANK = {
    viewer: 1,
    commenter: 2,
    editor: 3,
    owner: 4,
};
function hasRole(userRole, requiredRole) {
    return exports.ROLE_RANK[userRole] >= exports.ROLE_RANK[requiredRole];
}
