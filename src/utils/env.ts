const SENSITIVE_KEY_PATTERN = /(password|secret|token|key|credential)/i

/**
 * 对敏感环境变量做脱敏，避免在日志中输出明文密钥。
 *
 * @author CaoMeiYouRen
 * @export
 * @param {Record<string, string>} env
 * @returns {Record<string, string>}
 */
export function maskEnv(env: Record<string, string>): Record<string, string> {
    return Object.fromEntries(
        Object.entries(env).map(([key, value]) => [
            key,
            SENSITIVE_KEY_PATTERN.test(key) ? '***' : value,
        ]),
    )
}
