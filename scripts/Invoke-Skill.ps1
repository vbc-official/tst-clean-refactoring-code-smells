<#
.SYNOPSIS
PowerShell runner for standalone skill repository tst-clean-refactoring-code-smells.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/tst-clean-refactoring-code-smells'
)

$ErrorActionPreference = 'Stop'
$SkillId = '112'
$SkillSlug = 'tst-clean-refactoring-code-smells'
$RepoUrl = 'https://github.com/vbc-official/tst-clean-refactoring-code-smells.git'

$RequiredInputs = @(
    @{ Field = 'Target Code'; Detail = 'File(s) and functions exhibiting duplication, deep nesting, or poor cohesion.' },
    @{ Field = 'Safety Net'; Detail = 'Existing unit/integration tests covering the target behavior (or add characterization tests first).' },
    @{ Field = 'Smell Inventory'; Detail = 'Specific smells observed (duplicate logic, long function, primitive obsession, switch proliferation).' },
    @{ Field = 'Constraints'; Detail = 'Public API signatures or performance budgets that must remain unchanged.' }
)
$Checklist = @(
    'Green baseline verified before refactoring began.',
    'Reduced nesting depth and eliminated duplicate logic blocks.',
    'Preserved public API contracts and edge-case guards.',
    'Full test suite, linter, and typechecker passing after final edit.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Safe Incremental Refactoring to Eliminate Duplication and Deep Nesting'
            Category = 'Testing, Debugging & Quality'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
