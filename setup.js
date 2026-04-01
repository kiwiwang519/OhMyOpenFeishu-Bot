const fs = require('fs');
const path = require('path');
const os = require('os');

const opencodeConfigPath = path.join(os.homedir(), '.config', 'opencode', 'opencode.json');
const pluginPath = path.join(__dirname, 'node_modules', 'opencode-feishu');

try {
    if (fs.existsSync(opencodeConfigPath)) {
        const config = JSON.parse(fs.readFileSync(opencodeConfigPath, 'utf8'));
        
        if (!config.plugin) config.plugin = [];
        
        // 移除旧的同名插件路径
        config.plugin = config.plugin.filter(p => !p.includes('opencode-feishu'));
        // 添加当前项目的插件路径
        config.plugin.push(pluginPath);
        
        fs.writeFileSync(opencodeConfigPath, JSON.stringify(config, null, 2));
        console.log('✅ 成功将飞书插件注册到 OpenCode 配置中！');
        console.log('👉 插件路径:', pluginPath);
    } else {
        console.error('❌ 未找到 OpenCode 配置文件，请确保 OpenCode 已正确安装。');
    }
} catch (e) {
    console.error('配置注入失败:', e.message);
}
